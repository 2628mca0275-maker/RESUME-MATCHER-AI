# Resume Matcher — Chrome Extension (v2.0)

A Chrome extension (Manifest V3) that auto-detects LinkedIn job postings and scores them against your saved PDF resume using **GPT-OSS 120B** in **Full Audit** mode.

## Highlights

- **Minimal UI aligned with the web app** — crisp white canvas, rich ink typography, hairline dividers, and electric blue accents
- **Single locked engine** — always runs `openai/gpt-oss-120b` in **Full Audit** (`Comprehensive`) mode
- **Segmented dial & unified KPI strip** — view Match Score, Matched, Missing, and Bonus counts at a glance
- **Click-to-copy skills & Markdown summary** — copy any missing/matched skill pill or the full summary in one click
- **Resume vault** — upload your PDF once (up to 10 MB); stored locally in `chrome.storage.local`
- **Live connection check** — quick Cloud / Local (`:8001`) presets and a **Test** button inside Settings
- **Blue toolbar badge** — subtle `#2563eb` indicator when browsing LinkedIn Jobs

---

## Setup

### 1. Start the Backend (optional for local dev)

```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

Make sure `backend/.env` defines `GROQ_API_KEY`.

### 2. Load the Extension in Chrome

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** and select the `extension/` folder

### 3. Upload Your Resume & Analyze

1. Click the extension icon and open the **Resume** tab
2. Upload your PDF resume (stored locally in Chrome)
3. Open any posting on `linkedin.com/jobs/...`
4. Click **Analyze This Job** for a GPT-OSS 120B Full Audit

---

## Settings

| Setting | Default | Notes |
|---|---|---|
| Backend API URL | `https://career-mentor-api-jatin.azurewebsites.net` | Use `Local :8001` preset for local dev |
| Web Analyzer URL | `https://career-mentor-ai.vercel.app` | Target for the **Full App** button (`Local :3000` preset available) |
| Model | `openai/gpt-oss-120b` (locked) | GPT-OSS 120B |
| Analysis Mode | `Full Audit` (locked) | Comprehensive depth |

---

## Regenerating Icons

```powershell
python extension/create_icons.py
```

Generates crisp anti-aliased `icon16.png`, `icon48.png`, and `icon128.png` in `extension/icons/`.

---

## Privacy

- Your resume text is stored locally in `chrome.storage.local` and is sent only to your configured Backend API URL during PDF extraction and analysis.
