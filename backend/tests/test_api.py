import io
import json
import os
import sys
import unittest
import zipfile
from pathlib import Path
from unittest.mock import MagicMock, patch

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

# llm_service checks GROQ_API_KEY at import time.
os.environ.setdefault("GROQ_API_KEY", "test-groq-key")

from fastapi.testclient import TestClient  # noqa: E402

import main as app_main  # noqa: E402
from models.schemas import LOCKED_DEPTH, LOCKED_MODEL  # noqa: E402
from routes import analysis as analysis_route  # noqa: E402
from routes import extension as extension_route  # noqa: E402
from services import llm_service  # noqa: E402
from utils import pdf_parser  # noqa: E402

SAMPLE_RESULT = {
    "skills_matched": ["Python", "FastAPI"],
    "skills_missing": ["Docker"],
    "skills_extra": ["SQL"],
    "experience_match": "Strong backend alignment.",
    "education_match": "Meets degree requirement.",
    "overall_match_percentage": 78,
    "selection_probability": "Medium",
    "strength_areas": ["API design"],
    "improvement_areas": ["Containerization"],
    "specific_recommendations": ["Add Dockerized deployment examples to your resume."],
    "interview_preparation": ["How do you manage async endpoints in FastAPI?"],
    "salary_competitiveness": "Market aligned",
}


class TestHealthAndCors(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app_main.app)

    def test_health_check(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(
            res.json(),
            {"status": "ok", "message": "AI Resume Matcher API is running"},
        )

    def test_cors_allows_localhost_3000(self):
        res = self.client.options(
            "/api/analyze",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "POST",
            },
        )
        self.assertEqual(
            res.headers.get("access-control-allow-origin"), "http://localhost:3000"
        )
        self.assertNotEqual(
            res.headers.get("access-control-allow-credentials"), "true"
        )

    def test_cors_allows_vercel_preview_and_chrome_extension(self):
        for origin in [
            "https://resume-matcher-pr-42.vercel.app",
            "chrome-extension://abcdefghijklmnopabcdefghijklmnop",
        ]:
            res = self.client.options(
                "/api/analyze",
                headers={
                    "Origin": origin,
                    "Access-Control-Request-Method": "POST",
                },
            )
            self.assertEqual(res.headers.get("access-control-allow-origin"), origin)

    def test_cors_blocks_unknown_origin(self):
        res = self.client.options(
            "/api/analyze",
            headers={
                "Origin": "https://evil.example.com",
                "Access-Control-Request-Method": "POST",
            },
        )
        self.assertNotEqual(
            res.headers.get("access-control-allow-origin"), "https://evil.example.com"
        )

    def test_cors_disallows_delete_method(self):
        res = self.client.options(
            "/api/analyze",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "DELETE",
            },
        )
        allow_methods = res.headers.get("access-control-allow-methods", "")
        self.assertNotIn("DELETE", allow_methods)


class TestAnalyzeEndpointAndService(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app_main.app)

    @patch.object(analysis_route, "run_analysis", return_value=SAMPLE_RESULT)
    def test_analyze_success_and_locked_override(self, mock_run):
        res = self.client.post(
            "/api/analyze",
            json={
                "job_description": "Need Python, FastAPI, Docker",
                "resume_text": "Built APIs with Python, FastAPI, SQL",
                "model": "llama-3.1-8b",
                "depth": "Quick",
                "temperature": 0.3,
            },
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["success"])
        self.assertEqual(body["model"], LOCKED_MODEL)
        self.assertEqual(body["depth"], LOCKED_DEPTH)
        self.assertEqual(body["result"]["overall_match_percentage"], 78)
        mock_run.assert_called_once_with(
            job_description="Need Python, FastAPI, Docker",
            resume_text="Built APIs with Python, FastAPI, SQL",
            temperature=0.3,
        )

    def test_analyze_missing_required_fields_returns_422(self):
        res = self.client.post("/api/analyze", json={"job_description": "Only JD"})
        self.assertEqual(res.status_code, 422)

    @patch.object(analysis_route, "run_analysis", side_effect=RuntimeError("Groq down"))
    def test_analyze_exception_returns_success_false(self, _mock_run):
        res = self.client.post(
            "/api/analyze",
            json={"job_description": "JD", "resume_text": "Resume"},
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertFalse(body["success"])
        self.assertIsNone(body["result"])
        self.assertEqual(body["error"], "Groq down")
        self.assertEqual(body["model"], LOCKED_MODEL)
        self.assertEqual(body["depth"], LOCKED_DEPTH)

    @patch.object(llm_service, "ChatGroq")
    def test_temperature_clamped_high_and_low(self, mock_chat_groq):
        mock_llm = MagicMock()
        mock_llm.invoke.return_value = MagicMock(content=json.dumps(SAMPLE_RESULT))
        mock_chat_groq.return_value = mock_llm

        llm_service.run_analysis("JD", "Resume", temperature=5.0)
        self.assertEqual(mock_chat_groq.call_args.kwargs["temperature"], 1.0)
        self.assertEqual(mock_chat_groq.call_args.kwargs["model"], LOCKED_MODEL)

        llm_service.run_analysis("JD", "Resume", temperature=-2.0)
        self.assertEqual(mock_chat_groq.call_args.kwargs["temperature"], 0.0)

    @patch.object(llm_service, "ChatGroq")
    def test_fenced_json_fallback(self, mock_chat_groq):
        mock_llm = MagicMock()
        fenced = f"Here is the result:\n```json\n{json.dumps(SAMPLE_RESULT)}\n```"
        mock_llm.invoke.return_value = MagicMock(content=fenced)
        mock_chat_groq.return_value = mock_llm

        result = llm_service.run_analysis("JD", "Resume")
        self.assertEqual(result["skills_matched"], ["Python", "FastAPI"])

    @patch.object(llm_service, "ChatGroq")
    def test_generic_fenced_block_fallback(self, mock_chat_groq):
        mock_llm = MagicMock()
        fenced = f"```\n{json.dumps(SAMPLE_RESULT)}\n```"
        mock_llm.invoke.return_value = MagicMock(content=fenced)
        mock_chat_groq.return_value = mock_llm

        result = llm_service.run_analysis("JD", "Resume")
        self.assertEqual(result["overall_match_percentage"], 78)

    @patch.object(llm_service, "ChatGroq")
    def test_non_json_llm_output_raises(self, mock_chat_groq):
        mock_llm = MagicMock()
        mock_llm.invoke.return_value = MagicMock(content="Sorry, I cannot help.")
        mock_chat_groq.return_value = mock_llm

        with self.assertRaises(Exception):
            llm_service.run_analysis("JD", "Resume")


class TestUploadResumeAndPdfParser(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app_main.app)

    @patch.object(analysis_route, "extract_text_from_pdf", return_value="Hello Resume")
    def test_upload_valid_pdf(self, _mock_extract):
        res = self.client.post(
            "/api/upload-resume",
            files={"file": ("resume.pdf", b"%PDF-1.4 dummy", "application/pdf")},
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["success"])
        self.assertEqual(body["text"], "Hello Resume")
        self.assertEqual(body["char_count"], len("Hello Resume"))

    def test_upload_non_pdf_rejected(self):
        res = self.client.post(
            "/api/upload-resume",
            files={"file": ("resume.docx", b"not a pdf", "application/octet-stream")},
        )
        self.assertEqual(res.status_code, 400)
        self.assertEqual(res.json()["detail"], "Only PDF files are supported.")

    def test_upload_uppercase_pdf_currently_rejected(self):
        # Documents current case-sensitive check in backend/routes/analysis.py.
        res = self.client.post(
            "/api/upload-resume",
            files={"file": ("RESUME.PDF", b"%PDF-1.4 dummy", "application/pdf")},
        )
        self.assertEqual(res.status_code, 400)

    @patch.object(analysis_route, "extract_text_from_pdf", return_value="")
    def test_upload_scanned_empty_pdf(self, _mock_extract):
        res = self.client.post(
            "/api/upload-resume",
            files={"file": ("scan.pdf", b"%PDF-1.4 scan", "application/pdf")},
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertFalse(body["success"])
        self.assertEqual(body["error"], "Could not extract text from the PDF.")

    @patch.object(
        analysis_route, "extract_text_from_pdf", side_effect=ValueError("Corrupt PDF")
    )
    def test_upload_corrupt_pdf_returns_500(self, _mock_extract):
        res = self.client.post(
            "/api/upload-resume",
            files={"file": ("bad.pdf", b"garbage", "application/pdf")},
        )
        self.assertEqual(res.status_code, 500)
        self.assertIn("Corrupt PDF", res.json()["detail"])

    def test_upload_missing_file_returns_422(self):
        res = self.client.post("/api/upload-resume")
        self.assertEqual(res.status_code, 422)

    @patch.object(pdf_parser, "PdfReader")
    def test_extract_text_skips_blank_pages(self, mock_reader_cls):
        p1, p2, p3 = MagicMock(), MagicMock(), MagicMock()
        p1.extract_text.return_value = "Page 1"
        p2.extract_text.return_value = None
        p3.extract_text.return_value = "Page 3"
        mock_reader_cls.return_value.pages = [p1, p2, p3]

        text = pdf_parser.extract_text_from_pdf(b"%PDF-1.4")
        self.assertEqual(text, "Page 1\nPage 3")


class TestExtensionDownload(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app_main.app)

    def test_download_extension_zip_contents_and_exclusions(self):
        res = self.client.get("/api/download-extension")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.headers.get("content-type"), "application/zip")
        self.assertIn(
            "resume-matcher-extension.zip",
            res.headers.get("content-disposition", ""),
        )

        with zipfile.ZipFile(io.BytesIO(res.content), "r") as zf:
            names = zf.namelist()
            self.assertTrue(names, "Extension ZIP should not be empty")
            for name in names:
                self.assertTrue(name.startswith("resume-matcher-extension/"))
                basename = Path(name).name
                self.assertNotIn(basename, extension_route.EXCLUDE)
            self.assertIn("resume-matcher-extension/manifest.json", names)
            self.assertIn("resume-matcher-extension/popup.js", names)
            self.assertIn("resume-matcher-extension/content.js", names)
            self.assertIn("resume-matcher-extension/background.js", names)


if __name__ == "__main__":
    unittest.main()
