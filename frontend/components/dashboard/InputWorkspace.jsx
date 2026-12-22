import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Trash2,
} from 'lucide-react';
import { API_URL } from '../../lib/api';
import { SAMPLE_PRESETS } from '../../lib/demoData';
import { AnimatedTabs } from '../ui/tabs';
import { FileUpload } from '../ui/file-upload';
import { cn } from '../../lib/utils';

const MODEL_ID = 'openai/gpt-oss-120b';
const MODEL_LABEL = 'GPT-OSS 120B';
const DEPTH_ID = 'Comprehensive';
const DEPTH_LABEL = 'Full Audit';

const MAX_PDF_BYTES = 10 * 1024 * 1024;

function countWords(text) {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export function InputWorkspace({
  expanded = true,
  collapsible = true,
  onToggleExpanded,
  onAnalyze,
  onPreviewSample,
  onStatusChange,
  loading,
  error,
  hasLiveResult,
  initialDraft = null,
  draftReady = true,
  onDraftChange,
}) {
  const [jd, setJd] = useState(initialDraft?.job_description || '');
  const [resumeText, setResumeText] = useState(initialDraft?.resume_text || '');
  const [resumeTab, setResumeTab] = useState('paste');
  const [temp, setTemp] = useState(
    typeof initialDraft?.temperature === 'number' ? initialDraft.temperature : 0.1
  );
  const [activePreset, setActivePreset] = useState('');
  const [localError, setLocalError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [pdfFileName, setPdfFileName] = useState('');
  const [pdfStatus, setPdfStatus] = useState('');

  useEffect(() => {
    if (!draftReady || !initialDraft) return;
    if (initialDraft.job_description) setJd(initialDraft.job_description);
    if (initialDraft.resume_text) setResumeText(initialDraft.resume_text);
    if (typeof initialDraft.temperature === 'number') setTemp(initialDraft.temperature);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftReady]);

  const hasJd = jd.trim().length > 0;
  const hasResume = resumeText.trim().length > 0;

  useEffect(() => {
    onStatusChange?.({
      hasJd,
      hasResume,
      modelLabel: MODEL_LABEL,
      depthLabel: DEPTH_LABEL,
    });
  }, [hasJd, hasResume, onStatusChange]);

  useEffect(() => {
    if (!draftReady) return;
    onDraftChange?.({
      job_description: jd,
      resume_text: resumeText,
      model: MODEL_ID,
      depth: DEPTH_ID,
      temperature: temp,
    });
  }, [draftReady, jd, resumeText, temp, onDraftChange]);

  const applyPreset = (preset) => {
    setJd(preset.jd);
    setResumeText(preset.resume);
    setResumeTab('paste');
    setActivePreset(preset.id);
    setPdfFileName('');
    setPdfStatus('');
    setLocalError('');
  };

  async function handleFileSelect(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setLocalError('Please select a valid PDF file (.pdf).');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setLocalError('PDF file exceeds the 10 MB size limit.');
      return;
    }

    setLocalError('');
    setUploading(true);
    setPdfFileName(file.name);
    setPdfStatus('Extracting text...');

    const form = new FormData();
    form.append('file', file);
    try {
      const res = await fetch(`${API_URL}/api/upload-resume`, {
        method: 'POST',
        body: form,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setResumeText(data.text);
        setActivePreset('');
        setPdfStatus(`${data.char_count.toLocaleString()} characters extracted`);
      } else {
        setLocalError(data?.error || data?.detail || 'Could not extract text from PDF.');
        setPdfFileName('');
        setPdfStatus('');
      }
    } catch {
      setLocalError(`Upload failed. Confirm the backend is running at ${API_URL}.`);
      setPdfFileName('');
      setPdfStatus('');
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit() {
    setLocalError('');
    if (!hasJd || !hasResume) {
      setLocalError('Add both a job description and a resume to run the analysis.');
      return;
    }
    onAnalyze({
      job_description: jd,
      resume_text: resumeText,
      model: MODEL_ID,
      depth: DEPTH_ID,
      temperature: temp,
    });
  }

  const displayError = localError || error;
  const isReady = hasJd && hasResume;

  return (
    <div className="rounded-2xl border border-[#e6e8ec] bg-white">
      {/* Clean single-row top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e8ec] px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="text-[14px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
            Inputs &amp; Configuration
          </span>
          {!expanded && (
            <span className="hidden text-[13px] text-[#687082] sm:inline">
              · {MODEL_LABEL} · {DEPTH_LABEL} · {countWords(jd)}w JD / {countWords(resumeText)}w resume
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {expanded && (
            <>
              <span className="mr-1 hidden text-[12px] text-[#8a92a2] sm:inline">Load:</span>
              {SAMPLE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors',
                    activePreset === p.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-[#525866] hover:bg-[#f6f7f9] hover:text-[#0a0d14]'
                  )}
                >
                  {p.name}
                </button>
              ))}
              {!hasLiveResult && onPreviewSample && (
                <>
                  <span className="h-3.5 w-px bg-[#e6e8ec]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={onPreviewSample}
                    className="rounded-md px-2.5 py-1 text-[12px] font-medium text-blue-600 transition-colors hover:bg-blue-50"
                  >
                    Preview Sample
                  </button>
                </>
              )}
            </>
          )}

          {collapsible && (
            <button
              type="button"
              onClick={onToggleExpanded}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12px] font-medium text-[#3d4454] transition-colors hover:bg-[#f6f7f9]"
            >
              <span>{expanded ? 'Collapse' : 'Edit Inputs'}</span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Expandable body */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="ws-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            {/* Dual Editors separated by a single clean vertical hairline */}
            <div className="grid grid-cols-1 divide-y divide-[#e6e8ec] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Left Editor: Job Description */}
              <div className="flex flex-col p-6">
                <div className="mb-3 flex min-h-[30px] items-center justify-between gap-2">
                  <label
                    htmlFor="jd-input"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0a0d14]"
                  >
                    <span>Target Job Description</span>
                    {hasJd && <Check className="h-3.5 w-3.5 text-blue-600" strokeWidth={2.5} />}
                  </label>

                  <div className="flex items-center gap-3">
                    {hasJd && (
                      <span className="font-mono text-[11px] text-[#8a92a2]">
                        {countWords(jd)} words
                      </span>
                    )}
                    {jd && (
                      <button
                        type="button"
                        onClick={() => {
                          setJd('');
                          setActivePreset('');
                        }}
                        className="inline-flex items-center gap-1 text-[12px] text-[#8a92a2] transition-colors hover:text-[#0a0d14]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <textarea
                  id="jd-input"
                  rows={12}
                  value={jd}
                  onChange={(e) => {
                    setJd(e.target.value);
                    setActivePreset('');
                  }}
                  placeholder="Paste the job description, required skills, and qualifications..."
                  className="min-h-[280px] flex-1 resize-y rounded-xl border border-transparent bg-[#f6f7f9] px-4 py-3.5 text-[13.5px] leading-[1.65] text-[#0a0d14] placeholder:text-[#9aa3b2] transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Right Editor: Resume */}
              <div className="flex flex-col p-6">
                <div className="mb-3 flex min-h-[30px] flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0a0d14]">
                    <span>Your Resume</span>
                    {hasResume && <Check className="h-3.5 w-3.5 text-blue-600" strokeWidth={2.5} />}
                  </span>

                  <div className="flex items-center gap-3">
                    {hasResume && resumeTab === 'paste' && (
                      <span className="font-mono text-[11px] text-[#8a92a2]">
                        {countWords(resumeText)} words
                      </span>
                    )}
                    {resumeText && resumeTab === 'paste' && (
                      <button
                        type="button"
                        aria-label="Clear resume"
                        onClick={() => {
                          setResumeText('');
                          setPdfFileName('');
                          setPdfStatus('');
                          setActivePreset('');
                        }}
                        className="inline-flex items-center gap-1 text-[12px] text-[#8a92a2] transition-colors hover:text-[#0a0d14]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Clear
                      </button>
                    )}
                    <AnimatedTabs
                      size="sm"
                      layoutId="resume-input-mode"
                      activeTab={resumeTab}
                      onChange={setResumeTab}
                      tabs={[
                        { id: 'paste', label: 'Paste' },
                        { id: 'upload', label: 'PDF' },
                      ]}
                    />
                  </div>
                </div>

                {resumeTab === 'paste' ? (
                  <textarea
                    id="resume-input"
                    rows={12}
                    value={resumeText}
                    onChange={(e) => {
                      setResumeText(e.target.value);
                      setActivePreset('');
                      setPdfFileName('');
                      setPdfStatus('');
                    }}
                    placeholder="Paste your full resume text here..."
                    className="min-h-[280px] flex-1 resize-y rounded-xl border border-transparent bg-[#f6f7f9] px-4 py-3.5 text-[13.5px] leading-[1.65] text-[#0a0d14] placeholder:text-[#9aa3b2] transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                  />
                ) : (
                  <div className="flex-1">
                    <FileUpload
                      uploading={uploading}
                      fileName={pdfFileName}
                      statusText={pdfStatus}
                      onSelectFile={handleFileSelect}
                      onClear={() => {
                        setPdfFileName('');
                        setPdfStatus('');
                        setResumeText('');
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Error Notice */}
            <AnimatePresence>
              {displayError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#e6e8ec] bg-[#fafafa] px-6 py-3.5"
                >
                  <div role="alert" className="flex items-start gap-2.5 text-[13px] font-medium text-[#0a0d14]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span className="break-words">{displayError}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Clean Inline Controls Footer Bar */}
            <div className="flex flex-col gap-5 border-t border-[#e6e8ec] bg-[#fafafa] px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {/* Locked Engine Spec */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-[#e6e8ec] bg-white px-3 py-1.5 text-[12px] font-medium text-[#0a0d14]">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                    <span>{MODEL_LABEL}</span>
                    <span className="h-3 w-px bg-[#e6e8ec]" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-medium text-blue-600">
                      {DEPTH_LABEL}
                    </span>
                  </span>
                </div>

                {/* Temperature slider */}
                <div className="flex items-center gap-2.5">
                  <label htmlFor="temp-slider" className="text-[12px] font-medium text-[#687082]">
                    Temp
                  </label>
                  <input
                    id="temp-slider"
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={temp}
                    aria-label="Model creativity temperature"
                    onChange={(e) => setTemp(parseFloat(e.target.value))}
                    className="ui-slider w-24 cursor-pointer"
                  />
                  <span className="w-6 font-mono text-[12px] font-medium text-[#0a0d14]">
                    {temp.toFixed(1)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || uploading}
                className={cn(
                  'group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-[13px] font-semibold text-white shadow-[0_1px_2px_rgba(37,99,235,0.25)] transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-55',
                  !isReady && 'opacity-80'
                )}
              >
                <span>Analyze Match</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
