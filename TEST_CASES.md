# Test Cases — Resume Matcher AI

Comprehensive test suite grounded directly in the codebase (`backend/`, `frontend/`, and `extension/`).

---

## 1. Backend API & Unit Test Cases (`backend/`)

### 1.1 Health & CORS (`backend/main.py`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| BE-01 | Health check | Backend running | `GET /` | HTTP `200`, JSON `{"status": "ok", "message": "AI Resume Matcher API is running"}`. | P0 |
| BE-02 | CORS allowed — local dev | Backend running | `OPTIONS /api/analyze` with `Origin: http://localhost:3000`, `Access-Control-Request-Method: POST` | Response includes `Access-Control-Allow-Origin: http://localhost:3000`; `Access-Control-Allow-Credentials` is absent/`false`. | P0 |
| BE-03 | CORS allowed — Vercel preview | Backend running | Request with `Origin: https://resume-matcher-pr-42.vercel.app` | Allowed via `allow_origin_regex`. | P1 |
| BE-04 | CORS allowed — Chrome extension | Backend running | Request with `Origin: chrome-extension://abcdefghijklmnopabcdefghijklmnop` | Allowed via `allow_origin_regex`. | P1 |
| BE-05 | CORS blocked — unknown origin | Backend running | Request with `Origin: https://evil.example.com` | Response omits `Access-Control-Allow-Origin` header for that origin. | P1 |
| BE-06 | CORS disallowed method | Backend running | `OPTIONS /api/analyze` with `Access-Control-Request-Method: DELETE` | `DELETE` not present in `Access-Control-Allow-Methods` (only `GET`, `POST`, `OPTIONS`). | P2 |

### 1.2 Analyze Endpoint (`POST /api/analyze` — `routes/analysis.py`, `models/schemas.py`, `services/llm_service.py`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| BE-07 | Valid full analysis | Valid `GROQ_API_KEY`; non-empty JD & resume | `POST /api/analyze` with `{"job_description": "...", "resume_text": "...", "temperature": 0.1}` | HTTP `200`, `success: true`, `model: "openai/gpt-oss-120b"`, `depth: "Comprehensive"`, `result` matches `AnalysisResult` schema (`overall_match_percentage` int, arrays of strings). | P0 |
| BE-08 | Locked model/depth override | Client sends `model: "llama-3.1-8b"`, `depth: "Quick"` | `POST /api/analyze` | Backend ignores client values; calls `ChatGroq` with `LOCKED_MODEL` (`openai/gpt-oss-120b`) and returns `model: "openai/gpt-oss-120b"`, `depth: "Comprehensive"`. | P0 |
| BE-09 | Default optional fields | Omit `model`, `depth`, `temperature` | `POST /api/analyze` with only `job_description` and `resume_text` | Succeeds using defaults `temperature=0.1`, `LOCKED_MODEL`, `LOCKED_DEPTH`. | P1 |
| BE-10 | Missing required fields | Omit `resume_text` or `job_description` | `POST /api/analyze` with `{}` or missing field | HTTP `422 Unprocessable Entity` (FastAPI/Pydantic validation error). | P0 |
| BE-11 | Empty string inputs | `job_description: ""`, `resume_text: ""` | `POST /api/analyze` | Documents current behavior: passes Pydantic (no `min_length` constraint) and invokes LLM. Should ideally return `422`/`400` if empty validation is added. | P2 |
| BE-12 | Temperature clamping — high | `temperature: 5.0` | Unit test `run_analysis()` / `POST /api/analyze` | Clamped to `1.0` via `max(0.0, min(1.0, float(temperature)))` before calling `ChatGroq`. | P1 |
| BE-13 | Temperature clamping — negative | `temperature: -2.0` | Unit test `run_analysis()` | Clamped to `0.0`. | P1 |
| BE-14 | LLM returns fenced ```` ```json ```` block | Mock `llm.invoke` returning ```` ```json { ... } ``` ```` | Unit test `run_analysis()` | `JsonOutputParser` fallback extracts inner JSON and returns parsed `dict`. | P1 |
| BE-15 | LLM returns generic ```` ``` ```` block | Mock `llm.invoke` returning ```` ``` { ... } ``` ```` | Unit test `run_analysis()` | Fallback strips triple backticks and parses valid JSON. | P2 |
| BE-16 | LLM returns invalid/non-JSON text | Mock `llm.invoke` returning `"Sorry, I cannot help"` | `POST /api/analyze` | HTTP `200`, `success: false`, `result: null`, `error` populated with parse error string, locked `model`/`depth` preserved. | P1 |
| BE-17 | Groq API exception / timeout | Mock `llm.invoke` raising exception | `POST /api/analyze` | HTTP `200`, `success: false`, `result: null`, `error` contains exception message. | P1 |
| BE-18 | Domain relevance guardrail | ML Engineer JD vs Python/PyTorch resume | `POST /api/analyze` | `skills_missing` does **not** suggest unrelated stacks (e.g., React, Java, C++) unless explicitly in JD. | P1 |
| BE-19 | Missing `GROQ_API_KEY` at startup | Unset `GROQ_API_KEY`, no `.env` | Import `services.llm_service` | Raises `RuntimeError("GROQ_API_KEY is not set...")`. | P1 |
| BE-20 | Azure env var precedence | `WEBSITE_SITE_NAME=career-mentor-api`, `GROQ_API_KEY=cloud_key`, local `.env` has `local_key` | Import `services.llm_service` | Skips `load_dotenv()`; uses `cloud_key`. | P1 |

### 1.3 Resume PDF Upload (`POST /api/upload-resume` — `routes/analysis.py`, `utils/pdf_parser.py`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| BE-21 | Valid single-page PDF | Text-based PDF (`resume.pdf`) | `POST /api/upload-resume` (`multipart/form-data`, field `file`) | HTTP `200`, `success: true`, `text` non-empty, `char_count == len(text)`. | P0 |
| BE-22 | Valid multi-page PDF | 3-page PDF with text on pages 1 and 3, blank page 2 | `POST /api/upload-resume` | Pages 1 and 3 joined with `"\n"`; blank page skipped cleanly (`if text:`). | P1 |
| BE-23 | Non-PDF file rejected | `resume.docx` or `resume.txt` | `POST /api/upload-resume` | HTTP `400`, `{"detail": "Only PDF files are supported."}`. | P0 |
| BE-24 | Uppercase `.PDF` extension | `RESUME.PDF` (valid PDF bytes) | `POST /api/upload-resume` | **Known bug check**: Currently returns HTTP `400` because `file.filename.endswith(".pdf")` is case-sensitive. Verify fix uses `.lower().endswith(".pdf")`. | P1 |
| BE-25 | Scanned / image-only PDF | Valid PDF with no embedded text layer | `POST /api/upload-resume` | HTTP `200`, `success: false`, `error: "Could not extract text from the PDF."`. | P1 |
| BE-26 | Corrupted PDF with `.pdf` name | Random bytes named `bad.pdf` | `POST /api/upload-resume` | HTTP `500` with `detail` describing `pypdf` parse failure. | P1 |
| BE-27 | Missing `file` field | Empty multipart request | `POST /api/upload-resume` | HTTP `422 Unprocessable Entity`. | P1 |
| BE-28 | Oversized PDF (>10 MB) | 12 MB valid PDF sent directly to API | `POST /api/upload-resume` | **Gap check**: Backend currently has no size limit (10 MB cap is client-side only). Confirm behavior or enforce server-side `413`. | P2 |
| BE-29 | Empty filename / `filename=None` | Upload part without filename | `POST /api/upload-resume` | **Known bug check**: `file.filename.endswith(".pdf")` raises `AttributeError` if `filename` is `None`. | P2 |

### 1.4 Extension ZIP Download (`GET /api/download-extension` — `routes/extension.py`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| BE-30 | Download valid ZIP | Backend running with `backend/extension_files/` present | `GET /api/download-extension` | HTTP `200`, `Content-Type: application/zip`, `Content-Disposition: attachment; filename=resume-matcher-extension.zip`. | P0 |
| BE-31 | ZIP folder structure | Response ZIP bytes | Inspect archive member names | All entries prefixed with `resume-matcher-extension/`; includes `manifest.json`, `popup.html`, `popup.js`, `popup.css`, `content.js`, `background.js`, `icons/*.png`. | P1 |
| BE-32 | Excluded files omitted | Place dummy `README.txt`, `.DS_Store`, `Thumbs.db`, `__pycache__/` in extension dir | `GET /api/download-extension` | None of `.git`, `__pycache__`, `.DS_Store`, `Thumbs.db`, `README.txt` appear in the ZIP. | P1 |
| BE-33 | Fallback directory | Rename/remove `backend/extension_files/` | Import route & call `GET /api/download-extension` | Falls back to workspace root `extension/`. | P2 |

---

## 2. Frontend Unit & Integration Test Cases (`frontend/`)

### 2.1 Utility Functions (`lib/analysis.js`, `lib/storage.js`, `lib/api.js`)

| ID | Scenario | Input | Expected Result | Priority |
|---|---|---|---|---|
| FE-01 | `parseList` — array input | `["Python", "", null, 42, "Docker"]` | **Known quirk check**: `.map(String)` runs before `.filter(Boolean)`, so `""` is dropped but `null` becomes literal `"null"` → `["Python", "null", "42", "Docker"]`. | P1 |
| FE-02 | `parseList` — JSON array string | `'["PyTorch", "SQL"]'` | Parses JSON and returns `["PyTorch", "SQL"]`. | P1 |
| FE-03 | `parseList` — malformed JSON string | `"[Python, SQL]"` | Falls back to comma split; trims whitespace. | P2 |
| FE-04 | `parseList` — single-letter skill | `"Python, R, C, SQL"` | **Known quirk check**: Comma fallback filters `s.length > 1`, so `"R"` and `"C"` are dropped. Verify intent or relax filter to `s.length > 0`. | P2 |
| FE-05 | `parseList` — null/undefined/number | `null`, `undefined`, `42` | Returns `[]`. | P1 |
| FE-06 | `buildMarkdownSummary` — complete data | `overall_match_percentage: 82`, populated lists, `salary_competitiveness` set | Contains `# Resume Match Analysis — 82%`, Compensation line, numbered roadmap, matched/missing/bonus counts. | P1 |
| FE-07 | `buildMarkdownSummary` — empty lists & no salary | Empty arrays, no `salary_competitiveness` | Omits Compensation line; renders `_None_` for empty sections; percentage defaults to `0`. | P2 |
| FE-08 | `saveDraft` / `loadDraft` round-trip | Valid draft object | Saved under `localStorage["cm_draft_inputs_v1"]` and restored identically on reload. | P1 |
| FE-09 | `loadDraft` — corrupted JSON | `localStorage.setItem("cm_draft_inputs_v1", "{bad")` | Returns `null` without throwing. | P1 |
| FE-10 | `saveDraft` — storage quota exceeded / blocked | Mock `localStorage.setItem` throwing `QuotaExceededError` | Swallows error silently; app continues working. | P2 |
| FE-11 | `saveDraft` / `loadDraft` — SSR | `typeof window === "undefined"` | `saveDraft` no-ops; `loadDraft` returns `null`. | P1 |
| FE-12 | `API_URL` fallback | Unset `NEXT_PUBLIC_API_URL` in dev vs prod | Dev → `http://localhost:8001`; prod → `https://career-mentor-api-jatin.azurewebsites.net`. | P1 |

### 2.2 Analyze Page & Input Workspace (`pages/analyze.jsx`, `components/dashboard/InputWorkspace.jsx`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| FE-13 | Empty submit validation | JD and/or resume blank or whitespace-only | Click **Analyze Match** | Shows inline alert `"Add both a job description and a resume to run the analysis."`; no network request sent. | P0 |
| FE-14 | Preset loading | Click a preset button (e.g., first `SAMPLE_PRESETS` item) | Inspect editors & tab | Populates JD and resume text, switches resume tab to **Paste**, clears PDF metadata/errors, highlights active preset. | P1 |
| FE-15 | Edit clears active preset | Preset active | Type into JD or resume textarea | Preset highlight clears; word count updates accurately; draft persists in `localStorage`. | P2 |
| FE-16 | Clear JD / Clear Resume | Populated textareas | Click **Clear** buttons | Clears respective field, hides word count, updates checkmark state. | P2 |
| FE-17 | PDF upload — happy path | Switch to **PDF** tab; backend online | Select valid `.pdf` under 10 MB | Shows `"Extracting text..."`, calls `POST /api/upload-resume`, sets `resumeText`, displays formatted character count. | P0 |
| FE-18 | PDF upload — non-PDF rejected | Select `cv.docx` | Trigger file select | Shows `"Please select a valid PDF file (.pdf)."` without calling API. | P0 |
| FE-19 | PDF upload — uppercase `.PDF` | Select `RESUME.PDF` under 10 MB | Trigger file select | Passes client check (`.toLowerCase()`), hits backend (will expose **BE-24** bug if backend is case-sensitive). | P1 |
| FE-20 | PDF upload — >10 MB rejected | Select 10.5 MB PDF | Trigger file select | Shows `"PDF file exceeds the 10 MB size limit."` without calling API. | P0 |
| FE-21 | PDF upload — backend unreachable | Backend offline | Select valid PDF | Shows `"Upload failed. Confirm the backend is running at <API_URL>."`; clears file name/status; re-enables controls. | P1 |
| FE-22 | Temperature slider | Default `0.1` | Drag slider to `0.7` | Label displays `0.7`, draft saves `temperature: 0.7`, submitted payload sends `0.7`. | P2 |
| FE-23 | Live analyze — success | Valid JD & resume, backend returns `success: true` | Click **Analyze Match** | Displays `MultiStepLoader` during fetch; on response collapses input panel, shows report with `Overview` tab active, scrolls to `#results`, shows `"Analysis complete"` toast. | P0 |
| FE-24 | Live analyze — API error payload | Backend returns HTTP `200`, `success: false, error: "Rate limited"` | Click **Analyze Match** | Stops loader, displays `"Rate limited"` inline alert; does not crash or replace prior valid report. | P1 |
| FE-25 | Live analyze — non-JSON HTTP 500 | Backend returns HTTP `500` plain text | Click **Analyze Match** | Shows `"Analysis failed (HTTP 500). Check your backend logs and GROQ_API_KEY."`. | P1 |
| FE-26 | Live analyze — network failure | Backend stopped | Click **Analyze Match** | Shows `"Could not reach backend server at <API_URL>. Make sure FastAPI is running."`. | P1 |
| FE-27 | Preview sample | No live result | Click **Preview Sample** | Loads `SAMPLE_DEMO_RESULT`, marks header `"Sample Preview Report"`, collapses inputs, switches to `Overview`. | P1 |
| FE-28 | Report tab switching | Report visible with missing skills | Switch **Overview** → **Skills & Playlists** → **Roadmap & Interview** | Active underline animates; **Skills & Playlists** badge equals `missing.length`; each section renders correctly. | P1 |
| FE-29 | Copy Summary | Report visible | Click **Copy Summary** | Writes Markdown summary to clipboard and shows `"Copied Markdown summary"` toast (or `"Clipboard unavailable"` error toast if denied). | P1 |
| FE-30 | Reset report | Report visible | Click **Reset** | Clears report, resets `isSample`/`meta`, expands input workspace, shows `"Cleared report"` toast; draft inputs remain preserved. | P1 |
| FE-31 | Toast auto-dismiss | Trigger any notification | Wait >2.6s | Toast disappears cleanly; rapid triggers reset the 2.6s timer without premature hide. | P2 |
| FE-32 | Draft hydration across reload | Enter JD, resume, temp `0.4` | Refresh `/analyze` | JD, resume, and temperature `0.4` restore from `localStorage`. | P1 |

### 2.3 PDF Export & Extension Modal (`lib/exportPdf.js`, `components/dashboard/ExtensionModal.jsx`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| FE-33 | Export PDF — full report | Valid report with all sections | Click **Export PDF** | Button disables with spinner (`"Exporting..."`), downloads multi-page A4 vector PDF, shows `"Downloaded PDF report"` toast. | P0 |
| FE-34 | Export PDF — Unicode sanitization | Result contains smart quotes `“”`, em-dashes `—`, bullets `•`, arrows `→`, emojis | Export PDF | `sanitize()` converts punctuation to ASCII and strips unsupported glyphs; no garbled PDF characters. | P1 |
| FE-35 | Export PDF — empty skills/no missing | `matched: []`, `missing: []`, `overall_match_percentage: 0` | Export PDF | No divide-by-zero (`totalReq` clamped to `1`); renders `"Needs Work"` label and empty-state italic text. | P2 |
| FE-36 | Export PDF — null result guard | Call `exportAnalysisToPdf(null)` directly | Unit test | Throws `Error("No analysis result to export.")`. | P2 |
| FE-37 | Extension modal — download success | Backend online | Open modal → click **Download Extension (.zip)** | Downloads `resume-matcher-extension.zip`, briefly shows **Downloaded**, triggers `"Extension ZIP downloaded"` toast. | P1 |
| FE-38 | Extension modal — backend offline | Backend down | Click **Download Extension (.zip)** | Shows error toast referencing `API_URL`; button re-enables. | P1 |
| FE-39 | Extension modal — close interactions | Modal open | Click backdrop or `X` button | Closes modal; clicking inside card does **not** close it. | P2 |

---

## 3. Chrome Extension Test Cases (`extension/`)

| ID | Scenario | Preconditions / Input | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| EX-01 | Badge indicator on LinkedIn job | Extension loaded unpacked | Open `https://www.linkedin.com/jobs/view/...` | Blue badge (`#2563eb`) appears on extension icon; `content.js` re-injected on SPA navigation. | P0 |
| EX-02 | Badge cleared off job page | Navigate from job page to `https://www.google.com` | Wait for tab load complete | Badge text cleared (`""`). | P1 |
| EX-03 | Resume Vault — upload PDF | Open popup → **Resume** tab | Drag-and-drop or browse valid PDF <10 MB | Progress reaches `100%`, saves `resumeText` & `resumeName` in `chrome.storage.local`, updates header pill & tab dot. | P0 |
| EX-04 | Resume Vault — invalid/large file | Drop `.txt` or 12 MB `.pdf` | Drop onto dropZone | Displays error message; does not upload or overwrite existing saved resume. | P1 |
| EX-05 | Resume Vault — clear saved resume | Resume saved | Click Clear button | Removes `resumeText` & `resumeName` from storage; header pill reverts to `"Upload resume"`. | P1 |
| EX-06 | Job detection — Method 1 (content script) | On LinkedIn job posting | Open popup or click refresh | Receives `{title, company, description}` via `GET_JOB_DATA`; banner turns detected; **Analyze** enabled. | P0 |
| EX-07 | Job detection — Method 2 (direct inject fallback) | Content script not responding (e.g., tab opened before install) | Open popup | Falls back to `chrome.scripting.executeScript` scraper and detects job. | P1 |
| EX-08 | Job detection — Method 3 (`tab.title` fallback) | Selectors return empty; title is `"ML Engineer \| Acme \| LinkedIn"` | Open popup | Uses `"ML Engineer"` as title/description and `"LinkedIn"` as company. | P2 |
| EX-09 | Non-LinkedIn tab | Active tab is `https://example.com` | Open popup | Banner displays `"Not on LinkedIn Jobs"`, status `"Idle"`, **Analyze** disabled. | P0 |
| EX-10 | Analyze without saved resume | Job detected, no resume in storage | Click **Analyze** | Shows error `"No resume saved yet. Upload your PDF in the Resume tab."` and auto-switches to **Resume** tab. | P0 |
| EX-11 | Analyze — success & dial rendering | Resume saved, job detected, backend returns `overall_match_percentage: 85` | Click **Analyze** | Shows animated timer/stages, renders 44-tick blue SVG dial, `"Strong Match"` badge, KPI count-ups, up to 14 missing/matched chips, up to 10 extra chips, up to 4 recommendations. | P0 |
| EX-12 | Verdict & dial color thresholds | Mock `overall_match_percentage`: `80`, `79`, `60`, `59`, `150`, `-10` | Run `renderResults()` | `80` → Strong Match (blue), `60–79` → Moderate Match (blue), `59` → Needs Work (ink `#0a0d14`); `150` clamped to `100%`, `-10` clamped to `0%`. | P1 |
| EX-13 | XSS safety in rendered results | Mock skill/recommendation containing `<img src=x onerror=alert(1)>` | Run `renderResults()` | Rendered as literal text via `textContent`; no script execution or HTML injection. | P0 |
| EX-14 | Settings — URL presets & legacy cleanup | Storage has legacy `model`, `depth` keys | Open popup → **Settings** tab | Deletes legacy `model`/`depth`; Cloud/Local presets fill input; trailing slashes stripped on Save. | P1 |
| EX-15 | Settings — API Test timeout | Point API URL to unresponsive host | Click **Test** | Aborts after 5s (`AbortController`) and displays `"Could not reach backend at that URL."`. | P1 |
| EX-16 | Copy skill chip & Copy Summary | Results visible | Click a skill chip; click **Copy Summary** | Copies chip text / Markdown summary to clipboard with toast confirmation. (**Known quirk**: missing `company` leaves a blank line in Markdown because `.filter((line) => line !== undefined)` keeps `""`.) | P2 |
| EX-17 | Open Full App | `webUrl` saved with trailing slash | Click **Open Web App** | Opens `<webUrl>/analyze` (no double slash) in a new Chrome tab. | P1 |
| EX-18 | Onboarding modal flow | Open popup → click How To | Advance through steps 1–4, test Skip & backdrop click | Steps update `01 / 04` → `04 / 04`, button changes to **Done**; sets `onboardingSeen: true` in storage. | P2 |

---

## 4. Known Code Issues & Gaps Found While Designing Tests

1. **Case-sensitive PDF check in backend** (`backend/routes/analysis.py`): `file.filename.endswith(".pdf")` rejects valid `.PDF` files with HTTP `400` and fails with `AttributeError` if `file.filename` is `None`. Both `InputWorkspace.jsx` and `extension/popup.js` use `.toLowerCase().endsWith('.pdf')`.
2. **Client-only 10 MB PDF limit**: `MAX_PDF_BYTES` is enforced in the frontend and extension, not in `POST /api/upload-resume`.
3. **Single-letter skills dropped in fallback parsing**: `parseList()` in `frontend/lib/analysis.js` and `extension/popup.js` filters `s.length > 1` on comma-split fallback, silently dropping skills like `"R"` or `"C"`.
4. **No empty-string / temperature bounds in Pydantic**: `AnalyzeRequest` accepts `job_description: ""`, `resume_text: ""`, and out-of-range `temperature` values (clamped only inside `llm_service.py`).
5. **Minor Markdown formatting bug in extension**: `popup.js` `btnCopySummary` uses `.filter((line) => line !== undefined)` instead of filtering empty company line cleanly.
6. **Hardcoded error status on `POST /api/analyze`**: Failures return HTTP `200` with `success: false` instead of `5xx`/`4xx` (important for monitoring/alerting checks, though frontend/extension expect this contract).
7. **`parseList` array coercion order** (`frontend/lib/analysis.js` & `extension/popup.js`): `.map(String).filter(Boolean)` converts `null`/`undefined` entries into literal `"null"`/`"undefined"` strings instead of dropping them.
