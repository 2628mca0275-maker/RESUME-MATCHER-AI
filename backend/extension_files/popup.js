const API_DEFAULT = 'https://career-mentor-api-jatin.azurewebsites.net';
const API_LOCAL = 'http://localhost:8001';
const WEB_DEFAULT = 'https://career-mentor-ai.vercel.app';
const WEB_LOCAL = 'http://localhost:3000';
const MAX_PDF_BYTES = 10 * 1024 * 1024;

// Locked engine — matches backend and web application
const LOCKED_MODEL = 'openai/gpt-oss-120b';
const LOCKED_DEPTH = 'Comprehensive';

const $ = (id) => document.getElementById(id);

const parseList = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v.map(String).map((s) => s.trim()).filter(Boolean);
  if (typeof v === 'string') {
    const trimmed = v.trim();
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map(String).map((s) => s.trim()).filter(Boolean);
      } catch {}
    }
    return trimmed.split(',').map((s) => s.trim()).filter((s) => s.length > 1);
  }
  return [];
};

const normalizeUrl = (raw, fallback) => {
  const cleaned = String(raw || '').trim().replace(/\/+$/, '');
  return cleaned || fallback;
};

let lastResult = null;
let currentJobData = null;
let loaderTimer = null;
let loaderStepTimers = [];
let toastTimer = null;

// ══════════════════════════════════════════════════════════════
// TAB SWITCHING (sliding blue underline matching website)
// ══════════════════════════════════════════════════════════════
const tabBar = $('tabBar');
const tabIndicator = $('tabIndicator');
const allTabs = document.querySelectorAll('.tab');

function positionIndicator(tab) {
  if (!tab || !tabBar || !tabIndicator) return;
  const barRect = tabBar.getBoundingClientRect();
  const tabRect = tab.getBoundingClientRect();
  tabIndicator.style.left = (tabRect.left - barRect.left) + 'px';
  tabIndicator.style.width = tabRect.width + 'px';
}

function switchTab(tabKey) {
  allTabs.forEach((t) => {
    const active = t.dataset.tab === tabKey;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.tab-content').forEach((p) => p.classList.remove('active'));

  const targetTab = document.querySelector(`[data-tab="${tabKey}"]`);
  const targetPanel = $('panel' + tabKey.charAt(0).toUpperCase() + tabKey.slice(1));
  if (targetTab && targetPanel) {
    targetPanel.classList.add('active');
    positionIndicator(targetTab);
  }
}

allTabs.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

$('resumeQuickPill').addEventListener('click', () => switchTab('resume'));

window.addEventListener('load', () => {
  const activeTab = document.querySelector('.tab.active');
  if (activeTab) positionIndicator(activeTab);
});

// ══════════════════════════════════════════════════════════════
// ONBOARDING GUIDE (minimal crisp SVG icons, zero emoji)
// ══════════════════════════════════════════════════════════════
const ONBOARDING_STEPS = [
  {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    title: 'Upload your resume once',
    desc: 'Open the Resume tab and upload your PDF (up to 10 MB). It is saved locally in Chrome storage and reused for every job.',
  },
  {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    title: 'Open any LinkedIn job',
    desc: 'Browse linkedin.com/jobs. A blue dot lights up on the extension icon when a posting is detected.',
  },
  {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
    title: 'Run Full Audit',
    desc: 'Every scan runs exclusively on GPT-OSS 120B in Full Audit mode for accurate skill-gap detection and role-specific guidance.',
  },
  {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    title: 'Copy gaps or open Full App',
    desc: 'Click any skill pill to copy it, copy a Markdown summary, or jump to the full web app for curated playlists and PDF export.',
  },
];

let obStep = 0;

function renderOnboardingStep() {
  const step = ONBOARDING_STEPS[obStep];
  $('obStepLabel').textContent = `0${obStep + 1} / 0${ONBOARDING_STEPS.length}`;
  $('obIcon').innerHTML = step.icon;
  $('obTitle').textContent = step.title;
  $('obDesc').textContent = step.desc;

  const bars = $('obDots').children;
  for (let i = 0; i < bars.length; i++) {
    bars[i].classList.toggle('active', i <= obStep);
  }

  $('obNext').textContent = obStep === ONBOARDING_STEPS.length - 1 ? 'Done' : 'Next';
  $('obSkip').textContent = obStep === ONBOARDING_STEPS.length - 1 ? 'Close' : 'Skip';
}

function showOnboarding() {
  obStep = 0;
  renderOnboardingStep();
  $('onboardingOverlay').hidden = false;
}

function hideOnboarding() {
  $('onboardingOverlay').hidden = true;
  chrome.storage.local.set({ onboardingSeen: true }).catch(() => {});
}

$('btnHowTo').addEventListener('click', showOnboarding);
$('obClose').addEventListener('click', hideOnboarding);
$('obSkip').addEventListener('click', hideOnboarding);
$('obNext').addEventListener('click', () => {
  if (obStep < ONBOARDING_STEPS.length - 1) {
    obStep++;
    renderOnboardingStep();
  } else {
    hideOnboarding();
  }
});

// Close modal on backdrop click
$('onboardingOverlay').addEventListener('click', (e) => {
  if (e.target === $('onboardingOverlay')) hideOnboarding();
});

// ══════════════════════════════════════════════════════════════
// SETTINGS (URL config + live Test button; engine locked)
// ══════════════════════════════════════════════════════════════
async function loadSettings() {
  try {
    // Clean up any legacy model/depth overrides from v1.x
    await chrome.storage.local.remove(['model', 'depth']);
    const s = await chrome.storage.local.get(['apiUrl', 'webUrl']);
    $('inputApiUrl').value = s.apiUrl || API_DEFAULT;
    $('inputWebUrl').value = s.webUrl || WEB_DEFAULT;
  } catch (e) {
    $('inputApiUrl').value = API_DEFAULT;
    $('inputWebUrl').value = WEB_DEFAULT;
  }
}

$('btnPresetCloud').addEventListener('click', () => {
  $('inputApiUrl').value = API_DEFAULT;
  setApiHint('Cloud endpoint selected. Click Save or Test.', '');
});

$('btnPresetLocal').addEventListener('click', () => {
  $('inputApiUrl').value = API_LOCAL;
  setApiHint('Local endpoint selected. Click Save or Test.', '');
});

$('btnWebLocal').addEventListener('click', () => {
  $('inputWebUrl').value = WEB_LOCAL;
});

function setApiHint(msg, mode) {
  const el = $('apiTestStatus');
  el.textContent = msg;
  el.className = 'field-hint' + (mode ? ' ' + mode : '');
}

$('btnTestApi').addEventListener('click', async () => {
  const url = normalizeUrl($('inputApiUrl').value, API_DEFAULT);
  setApiHint('Checking connection…', '');
  $('btnTestApi').disabled = true;
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${url}/`, { signal: controller.signal });
    clearTimeout(t);
    if (res.ok) {
      setApiHint('Connected — backend API is online.', 'ok');
    } else {
      setApiHint(`Server responded with HTTP ${res.status}.`, 'err');
    }
  } catch {
    setApiHint('Could not reach backend at that URL.', 'err');
  } finally {
    $('btnTestApi').disabled = false;
  }
});

$('btnSaveSettings').addEventListener('click', async () => {
  const apiUrl = normalizeUrl($('inputApiUrl').value, API_DEFAULT);
  const webUrl = normalizeUrl($('inputWebUrl').value, WEB_DEFAULT);
  $('inputApiUrl').value = apiUrl;
  $('inputWebUrl').value = webUrl;

  await chrome.storage.local.set({ apiUrl, webUrl });
  $('settingsSaved').hidden = false;
  showToast('Settings saved');
  setTimeout(() => { $('settingsSaved').hidden = true; }, 2000);
});

// ══════════════════════════════════════════════════════════════
// RESUME VAULT
// ══════════════════════════════════════════════════════════════
async function loadResumeStatus() {
  try {
    const { resumeText, resumeName } = await chrome.storage.local.get(['resumeText', 'resumeName']);
    const card = $('resumeStatus');
    const quickPill = $('resumeQuickPill');
    const dot = $('resumeTabDot');

    if (resumeText) {
      const name = resumeName || 'Resume.pdf';
      const words = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
      card.classList.add('has-resume');
      $('resumeStatusTitle').textContent = name;
      $('resumeStatusText').textContent = `${words.toLocaleString()} words · ${resumeText.length.toLocaleString()} characters saved`;
      $('btnClearResume').hidden = false;
      dot.hidden = false;

      quickPill.textContent = name;
      quickPill.title = `Saved resume: ${name}`;
      quickPill.classList.add('ready');
    } else {
      card.classList.remove('has-resume');
      $('resumeStatusTitle').textContent = 'No resume saved';
      $('resumeStatusText').textContent = 'Upload a PDF resume once to reuse on every LinkedIn job.';
      $('btnClearResume').hidden = true;
      dot.hidden = true;

      quickPill.textContent = 'Upload resume';
      quickPill.title = 'Click to upload your PDF resume';
      quickPill.classList.remove('ready');
    }
  } catch (e) {
    console.error('Failed to load resume status:', e);
  }
}

const dz = $('dropZone');
dz.addEventListener('click', () => $('fileInput').click());
dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
dz.addEventListener('drop', (e) => {
  e.preventDefault();
  dz.classList.remove('dragover');
  handleFile(e.dataTransfer.files[0]);
});
$('fileInput').addEventListener('change', (e) => {
  handleFile(e.target.files[0]);
  e.target.value = '';
});

async function handleFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.pdf')) {
    showError('uploadError', 'Only PDF files (.pdf) are supported.');
    return;
  }
  if (file.size > MAX_PDF_BYTES) {
    showError('uploadError', 'PDF exceeds the 10 MB size limit.');
    return;
  }

  $('uploadError').hidden = true;
  $('uploadSuccess').hidden = true;
  $('uploadProgress').hidden = false;
  $('progressFill').style.width = '12%';

  let pct = 12;
  const timer = setInterval(() => {
    pct = Math.min(pct + 14, 86);
    $('progressFill').style.width = pct + '%';
  }, 120);

  const { apiUrl } = await chrome.storage.local.get('apiUrl');
  const baseUrl = normalizeUrl(apiUrl, API_DEFAULT);
  const form = new FormData();
  form.append('file', file);

  try {
    const res = await fetch(`${baseUrl}/api/upload-resume`, { method: 'POST', body: form });
    const data = await res.json().catch(() => null);
    clearInterval(timer);

    if (res.ok && data?.success && data?.text) {
      $('progressFill').style.width = '100%';
      await chrome.storage.local.set({ resumeText: data.text, resumeName: file.name });
      $('uploadSuccess').textContent = `Extracted ${Number(data.char_count || data.text.length).toLocaleString()} characters from "${file.name}".`;
      $('uploadSuccess').hidden = false;
      showToast('Resume saved');
      setTimeout(() => { $('uploadProgress').hidden = true; }, 500);
      await loadResumeStatus();
    } else {
      $('uploadProgress').hidden = true;
      showError('uploadError', data?.error || data?.detail || `Upload failed (HTTP ${res.status}).`);
    }
  } catch {
    clearInterval(timer);
    $('uploadProgress').hidden = true;
    showError('uploadError', `Could not reach backend at ${baseUrl}.`);
  }
}

$('btnClearResume').addEventListener('click', async () => {
  await chrome.storage.local.remove(['resumeText', 'resumeName']);
  $('uploadSuccess').hidden = true;
  showToast('Resume removed');
  await loadResumeStatus();
});

// ══════════════════════════════════════════════════════════════
// LINKEDIN JOB DETECTION
// ══════════════════════════════════════════════════════════════
$('btnRefreshJob').addEventListener('click', async () => {
  const btn = $('btnRefreshJob');
  btn.classList.remove('spinning');
  void btn.offsetWidth;
  btn.classList.add('spinning');
  await detectJob();
});

async function detectJob() {
  let tab;
  try {
    const [t] = await chrome.tabs.query({ active: true, currentWindow: true });
    tab = t;
  } catch {
    setStatus('Ready', 'idle');
    return;
  }

  if (!tab || !tab.url || !tab.url.includes('linkedin.com/jobs')) {
    currentJobData = null;
    $('jobBanner').classList.remove('detected');
    $('jobTitle').textContent = 'Not on LinkedIn Jobs';
    $('jobSub').textContent = 'Open any linkedin.com/jobs page to scan';
    $('btnAnalyze').disabled = true;
    setStatus('Idle', 'idle');
    return;
  }

  // Method 1: Message content script
  try {
    const data = await chrome.tabs.sendMessage(tab.id, { type: 'GET_JOB_DATA' });
    if (data && (data.title || data.description)) {
      setJobDetected(data);
      return;
    }
  } catch {}

  // Method 2: Inject direct scraper
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const query = (selectors) => {
          for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (el && el.innerText.trim()) return el.innerText.trim();
          }
          return '';
        };
        const title = query([
          '.job-details-jobs-unified-top-card__job-title h1',
          '.job-details-jobs-unified-top-card__job-title',
          'h1.t-24',
          'h1.t-20',
          '.topcard__title',
          '.jobs-unified-top-card__job-title',
          'h1',
        ]);
        const company = query([
          '.job-details-jobs-unified-top-card__company-name a',
          '.job-details-jobs-unified-top-card__company-name',
          '.job-details-jobs-unified-top-card__primary-description-container a',
          '.topcard__org-name-link',
          '.jobs-unified-top-card__company-name',
          'a[data-tracking-control-name="public_jobs_topcard-org-name"]',
        ]);
        let description = query([
          '#job-details',
          '.jobs-description-content__text',
          '.jobs-description__content',
          '.jobs-box__html-content',
          '.jobs-description',
          'article[class*="description"]',
          '.jobs-description-content',
          '.description__text',
        ]);
        if (!description) {
          const rightPane = document.querySelector('.jobs-search__job-details, .job-view-layout');
          if (rightPane) description = rightPane.innerText.trim();
        }
        if (!title && !description) return null;
        return {
          title: title || 'Job Posting',
          company: company || 'LinkedIn',
          description: description || title,
        };
      },
    });
    if (result?.result) {
      setJobDetected(result.result);
      return;
    }
  } catch {}

  // Method 3: Page title fallback
  if (tab.title && tab.title.includes('|')) {
    const first = tab.title.split('|')[0].trim();
    if (first) {
      setJobDetected({
        title: first,
        company: 'LinkedIn',
        description: first,
      });
      return;
    }
  }

  currentJobData = null;
  $('jobBanner').classList.remove('detected');
  $('jobTitle').textContent = 'Job details not ready';
  $('jobSub').textContent = 'Refresh the LinkedIn tab and click scan';
  $('btnAnalyze').disabled = true;
  setStatus('Refresh', 'idle');
}

function setJobDetected(data) {
  currentJobData = data;
  $('jobBanner').classList.add('detected');
  $('jobTitle').textContent = data.title || 'Job Posting';
  $('jobSub').textContent = data.company || 'LinkedIn';
  $('btnAnalyze').disabled = false;
  setStatus('Ready', 'active');
}

function setStatus(text, state) {
  const pill = $('statusPill');
  $('statusText').textContent = text;
  pill.className = 'status-pill' + (state === 'active' ? ' active' : state === 'offline' ? ' offline' : '');
}

// ══════════════════════════════════════════════════════════════
// LOADER HELPERS
// ══════════════════════════════════════════════════════════════
function startLoader() {
  stopLoader();
  $('loader').hidden = false;
  $('loaderTime').textContent = '0.0s';
  $('loaderStep').textContent = 'Parsing job requirements and resume structure…';
  $('loaderBarFill').style.width = '18%';

  const start = performance.now();
  loaderTimer = setInterval(() => {
    $('loaderTime').textContent = ((performance.now() - start) / 1000).toFixed(1) + 's';
  }, 100);

  const stages = [
    { ms: 1100, pct: '42%', text: 'Mapping matched, missing, and bonus competencies…' },
    { ms: 2600, pct: '68%', text: 'Scoring fit with GPT-OSS 120B (Full Audit)…' },
    { ms: 4400, pct: '86%', text: 'Drafting prioritized action recommendations…' },
  ];
  loaderStepTimers = stages.map((st) =>
    setTimeout(() => {
      $('loaderBarFill').style.width = st.pct;
      $('loaderStep').textContent = st.text;
    }, st.ms)
  );
}

function stopLoader() {
  if (loaderTimer) {
    clearInterval(loaderTimer);
    loaderTimer = null;
  }
  loaderStepTimers.forEach(clearTimeout);
  loaderStepTimers = [];
  $('loader').hidden = true;
}

// ══════════════════════════════════════════════════════════════
// ANALYSIS (strictly locked to GPT-OSS 120B + Full Audit)
// ══════════════════════════════════════════════════════════════
$('btnAnalyze').addEventListener('click', runAnalysis);
$('btnReanalyze').addEventListener('click', runAnalysis);

async function runAnalysis() {
  const { resumeText, apiUrl } = await chrome.storage.local.get(['resumeText', 'apiUrl']);
  const baseUrl = normalizeUrl(apiUrl, API_DEFAULT);

  if (!resumeText) {
    showError('errorBox', 'No resume saved yet. Upload your PDF in the Resume tab.');
    switchTab('resume');
    return;
  }
  if (!currentJobData) {
    showError('errorBox', 'No LinkedIn job detected. Open a job posting and click scan.');
    return;
  }

  $('errorBox').hidden = true;
  $('results').hidden = true;
  $('emptyHint').hidden = true;
  $('btnAnalyze').disabled = true;
  setStatus('Scanning', 'active');
  startLoader();

  try {
    const res = await fetch(`${baseUrl}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        job_description: currentJobData.description || currentJobData.title,
        resume_text: resumeText,
        model: LOCKED_MODEL,
        depth: LOCKED_DEPTH,
        temperature: 0.1,
      }),
    });
    const data = await res.json().catch(() => null);
    stopLoader();
    $('btnAnalyze').disabled = false;

    if (res.ok && data?.success && data?.result) {
      lastResult = data.result;
      renderResults(data.result);
      setStatus('Analyzed', 'active');
    } else {
      showError('errorBox', data?.error || data?.detail || `Analysis failed (HTTP ${res.status}).`);
      setStatus('Error', 'offline');
    }
  } catch {
    stopLoader();
    $('btnAnalyze').disabled = false;
    showError('errorBox', `Cannot reach backend at ${baseUrl}. Check Settings.`);
    setStatus('Offline', 'offline');
  }
}

// ══════════════════════════════════════════════════════════════
// RESULTS RENDERING (44-tick SVG segmented dial + safe DOM)
// ══════════════════════════════════════════════════════════════
function renderResults(r) {
  const pct = Math.min(100, Math.max(0, Math.round(Number(r.overall_match_percentage) || 0)));
  const matched = parseList(r.skills_matched);
  const missing = parseList(r.skills_missing);
  const extra = parseList(r.skills_extra);
  const recs = parseList(r.specific_recommendations);

  // Verdict badge aligned with ScoreOverview.jsx
  const verdictText = pct >= 80 ? 'Strong Match' : pct >= 60 ? 'Moderate Match' : 'Needs Work';
  const verdictPill = $('verdictPill');
  verdictPill.textContent = verdictText;
  verdictPill.className = 'verdict-pill' + (pct >= 80 ? '' : pct >= 60 ? ' mid' : ' low');
  $('scoreVerdict').textContent = pct >= 80 ? 'Strong' : pct >= 60 ? 'Fair' : 'Gap';
  $('scoreProb').textContent = `Selection odds: ${r.selection_probability || 'Moderate'}`;

  // Segmented 44-tick SVG dial
  drawSegmentedDial(pct);
  animateCountup($('scoreNum'), pct, '%');

  // KPI strip
  animateCountup($('statMatchedVal'), matched.length, '');
  animateCountup($('statMissingVal'), missing.length, '');
  animateCountup($('statExtraVal'), extra.length, '');

  // Safe DOM chip rendering (zero innerHTML injection)
  renderChips('chipsMissing', missing, 'missing', 14);
  renderChips('chipsMatched', matched, 'matched', 14);
  $('matchedCountLabel').textContent = `${matched.length} total`;

  if (extra.length) {
    $('sectionExtra').hidden = false;
    renderChips('chipsExtra', extra, 'extra', 10);
    $('extraCountLabel').textContent = `${extra.length} total`;
  } else {
    $('sectionExtra').hidden = true;
  }

  // Editorial numbered recommendations (safe textContent)
  const recList = $('recList');
  recList.textContent = '';
  recs.slice(0, 4).forEach((text, idx) => {
    const li = document.createElement('li');
    li.className = 'rec-item';

    const num = document.createElement('span');
    num.className = 'rec-num';
    num.textContent = String(idx + 1).padStart(2, '0');

    const body = document.createElement('span');
    body.textContent = text;

    li.appendChild(num);
    li.appendChild(body);
    recList.appendChild(li);
  });
  $('sectionRec').hidden = recs.length === 0;

  $('results').hidden = false;
}

function drawSegmentedDial(pct) {
  const svg = $('dialSvg');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  svg.textContent = '';

  const totalTicks = 44;
  const activeTicks = Math.round((pct / 100) * totalTicks);
  const cx = 74;
  const cy = 74;
  const rInner = 52;
  const rOuter = 64;

  for (let i = 0; i < totalTicks; i++) {
    const angleDeg = -90 + (i * 360) / totalTicks;
    const rad = (angleDeg * Math.PI) / 180;
    const x1 = cx + rInner * Math.cos(rad);
    const y1 = cy + rInner * Math.sin(rad);
    const x2 = cx + rOuter * Math.cos(rad);
    const y2 = cy + rOuter * Math.sin(rad);

    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', x1.toFixed(2));
    line.setAttribute('y1', y1.toFixed(2));
    line.setAttribute('x2', x2.toFixed(2));
    line.setAttribute('y2', y2.toFixed(2));
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('stroke-width', i < activeTicks ? '3.4' : '2.2');
    line.setAttribute('stroke', i < activeTicks ? (pct >= 60 ? '#2563eb' : '#0a0d14') : '#e6e8ec');
    svg.appendChild(line);
  }
}

function animateCountup(el, end, suffix) {
  const duration = 680;
  const start = performance.now();
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(easeOut(p) * end) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function renderChips(containerId, list, type, limit) {
  const el = $(containerId);
  el.textContent = '';

  if (!list.length) {
    const empty = document.createElement('span');
    empty.className = 'chip-empty';
    empty.textContent = 'None detected';
    el.appendChild(empty);
    return;
  }

  list.slice(0, limit).forEach((skill) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip ${type}`;
    btn.textContent = skill;
    btn.title = 'Click to copy';
    btn.addEventListener('click', () => copyText(skill, `Copied "${skill}"`));
    el.appendChild(btn);
  });
}

// ── Copy Summary & Open Web App ──────────────────────────────
$('btnCopySummary').addEventListener('click', () => {
  if (!lastResult) return;
  const pct = Number(lastResult.overall_match_percentage) || 0;
  const matched = parseList(lastResult.skills_matched);
  const missing = parseList(lastResult.skills_missing);
  const extra = parseList(lastResult.skills_extra);
  const recs = parseList(lastResult.specific_recommendations);

  const md = [
    `# ${currentJobData?.title || 'Job Match'} — ${pct}%`,
    currentJobData?.company ? `Company: ${currentJobData.company}` : '',
    `Engine: GPT-OSS 120B · Full Audit`,
    `Selection Odds: ${lastResult.selection_probability || 'N/A'}`,
    '',
    `## Matched (${matched.length})`,
    matched.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Missing (${missing.length})`,
    missing.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Bonus (${extra.length})`,
    extra.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Recommendations`,
    recs.map((r, i) => `${i + 1}. ${r}`).join('\n') || '_None_',
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  copyText(md, 'Copied summary');
});

$('btnOpenWeb').addEventListener('click', async () => {
  const { webUrl } = await chrome.storage.local.get('webUrl');
  const target = `${normalizeUrl(webUrl, WEB_DEFAULT)}/analyze`;
  if (chrome.tabs?.create) {
    chrome.tabs.create({ url: target });
  } else {
    window.open(target, '_blank');
  }
});

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast('Clipboard unavailable');
  }
}

// ── Error & Toast ────────────────────────────────────────────
function showError(id, msg) {
  const textEl = $(id + 'Text');
  if (textEl) textEl.textContent = msg;
  else $(id).textContent = msg;
  $(id).hidden = false;
}

function showToast(message) {
  const slot = $('toastSlot');
  slot.textContent = '';

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  slot.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => { slot.textContent = ''; }, 200);
  }, 2100);
}

// ══════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════
(async () => {
  $('onboardingOverlay').hidden = true;
  $('loader').hidden = true;

  await loadSettings();
  await loadResumeStatus();
  await detectJob();
})();
