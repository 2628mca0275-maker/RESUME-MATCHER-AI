import Head from 'next/head';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { API_URL } from '../lib/api';
import { buildMarkdownSummary, parseList } from '../lib/analysis';
import { SAMPLE_DEMO_RESULT } from '../lib/demoData';
import { exportAnalysisToPdf } from '../lib/exportPdf';
import { loadDraft, saveDraft } from '../lib/storage';
import { cn } from '../lib/utils';
import { Navbar } from '../components/dashboard/Navbar';
import { Footer } from '../components/dashboard/Footer';
import { InputWorkspace } from '../components/dashboard/InputWorkspace';
import { ScoreOverview } from '../components/dashboard/ScoreOverview';
import { SkillMatrix } from '../components/dashboard/SkillMatrix';
import { LearningPathSection } from '../components/dashboard/LearningPathSection';
import { ExtensionModal } from '../components/dashboard/ExtensionModal';
import { MultiStepLoader } from '../components/ui/multi-step-loader';

const REPORT_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skills & Playlists' },
  { id: 'roadmap', label: 'Roadmap & Interview' },
];

export default function AnalyzePage() {
  const [draft, setDraft] = useState(null);
  const [draftReady, setDraftReady] = useState(false);
  const [result, setResult] = useState(null);
  const [isSample, setIsSample] = useState(false);
  const [meta, setMeta] = useState(null);
  const [reportTab, setReportTab] = useState('overview');
  const [workspaceStatus, setWorkspaceStatus] = useState({
    hasJd: false,
    hasResume: false,
    modelLabel: 'GPT-OSS 120B',
    depthLabel: 'Full Audit',
  });
  const [inputExpanded, setInputExpanded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [error, setError] = useState('');
  const [extOpen, setExtOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    setDraft(loadDraft());
    setDraftReady(true);
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const handleDraftChange = useCallback((nextDraft) => {
    saveDraft(nextDraft);
  }, []);

  const handleStatusChange = useCallback((nextStatus) => {
    setWorkspaceStatus((prev) => {
      if (
        prev.hasJd === nextStatus.hasJd &&
        prev.hasResume === nextStatus.hasResume &&
        prev.modelLabel === nextStatus.modelLabel &&
        prev.depthLabel === nextStatus.depthLabel
      ) {
        return prev;
      }
      return nextStatus;
    });
  }, []);

  const matched      = useMemo(() => parseList(result?.skills_matched), [result]);
  const missing      = useMemo(() => parseList(result?.skills_missing), [result]);
  const extra        = useMemo(() => parseList(result?.skills_extra), [result]);
  const strengths    = useMemo(() => parseList(result?.strength_areas), [result]);
  const improvements = useMemo(() => parseList(result?.improvement_areas), [result]);
  const recs         = useMemo(() => parseList(result?.specific_recommendations), [result]);
  const interview    = useMemo(() => parseList(result?.interview_preparation), [result]);

  async function handleAnalyze(payload) {
    setError('');
    setLoading(true);
    saveDraft(payload);
    try {
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.result) {
        setResult(data.result);
        setIsSample(false);
        setReportTab('overview');
        setMeta({
          model: 'GPT-OSS 120B',
          depth: 'Full Audit',
          analyzedAt: new Date().toISOString(),
        });
        setInputExpanded(false);
        notify('Analysis complete');
        setTimeout(() => {
          document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 160);
      } else {
        setError(
          data?.error ||
            data?.detail ||
            `Analysis failed (HTTP ${res.status}). Check your backend logs and GROQ_API_KEY.`
        );
      }
    } catch {
      setError(`Could not reach backend server at ${API_URL}. Make sure FastAPI is running.`);
    } finally {
      setLoading(false);
    }
  }

  function handlePreviewSample() {
    setError('');
    setResult(SAMPLE_DEMO_RESULT);
    setIsSample(true);
    setReportTab('overview');
    setMeta({
      model: 'Sample Preview',
      depth: 'Full Audit',
      analyzedAt: new Date().toISOString(),
    });
    setInputExpanded(false);
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 160);
  }

  async function handleExportPdf() {
    if (!result || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportAnalysisToPdf(
        result,
        { matched, missing, extra, strengths, improvements, recs, interview },
        meta
      );
      notify('Downloaded PDF report');
    } catch {
      notify('Could not generate PDF report', 'error');
    } finally {
      setExportingPdf(false);
    }
  }

  async function handleCopySummary() {
    if (!result) return;
    const md = buildMarkdownSummary(result, { matched, missing, extra, recs });
    try {
      await navigator.clipboard.writeText(md);
      notify('Copied Markdown summary');
    } catch {
      notify('Clipboard unavailable', 'error');
    }
  }

  function handleClearReport() {
    setResult(null);
    setIsSample(false);
    setMeta(null);
    setInputExpanded(true);
    notify('Cleared report');
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-[#0a0d14]">
      <Head>
        <title>Analyze Resume — Resume Matcher AI</title>
        <meta
          name="description"
          content="Paste a job description and upload your PDF resume for instant Groq AI skill-gap analysis, curated playlists, learning roadmap, and PDF export."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar activeRoute="analyze" onOpenExtension={() => setExtOpen(true)} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8a92a2]">
              {result
                ? isSample
                  ? 'Sample Preview Report'
                  : `Live Report · ${meta?.model || ''} · ${meta?.depth || ''}`
                : `Ready · ${workspaceStatus.modelLabel} · ${workspaceStatus.depthLabel}`}
            </p>
            <h1 className="mt-1.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0a0d14] sm:text-[34px]">
              Analyze Resume
            </h1>
            <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-[#687082]">
              Compare your resume against any job description. Get clear skill gaps, curated playlists, a learning roadmap, and a print-ready PDF report.
            </p>
          </div>

          {result && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleClearReport}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12.5px] font-medium text-[#525866] transition-colors hover:bg-[#f6f7f9] hover:text-[#0a0d14]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12.5px] font-medium text-[#3d4454] transition-colors hover:bg-[#f6f7f9]"
              >
                <Copy className="h-3.5 w-3.5 text-[#8a92a2]" />
                <span>Copy Summary</span>
              </button>
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={exportingPdf}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0a0d14] px-3.5 text-[12.5px] font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-55"
              >
                {exportingPdf ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FileDown className="h-3.5 w-3.5" />
                )}
                <span>{exportingPdf ? 'Exporting...' : 'Export PDF'}</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Clean Input Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <InputWorkspace
            expanded={inputExpanded}
            collapsible={Boolean(result)}
            onToggleExpanded={() => setInputExpanded((prev) => !prev)}
            initialDraft={draft}
            draftReady={draftReady}
            onDraftChange={handleDraftChange}
            onStatusChange={handleStatusChange}
            onAnalyze={handleAnalyze}
            onPreviewSample={handlePreviewSample}
            loading={loading}
            error={error}
            hasLiveResult={Boolean(result && !isSample)}
          />
        </motion.div>

        {/* Quiet 4-Column Expectations Row when empty (zero box soup) */}
        {!result && (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#e6e8ec] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: '01', t: 'Score & Breakdown', d: 'Radial match dial, skill share donut, and executive hiring verdict.' },
              { n: '02', t: 'Skills Matrix', d: 'Searchable matched, missing, and bonus skills with click-to-copy.' },
              { n: '03', t: 'Curated Playlists', d: 'Top YouTube playlists and official docs matched to every skill gap.' },
              { n: '04', t: 'Roadmap & PDF', d: 'Week-by-week interactive evolution plan and multi-page PDF export.' },
            ].map((item) => (
              <div key={item.n}>
                <span className="font-mono text-[11px] font-medium text-[#9aa3b2]">
                  {item.n}
                </span>
                <h2 className="mt-2 text-[14px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
                  {item.t}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#687082]">
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tabbed Report Output (Ultra-Clean, Zero Overwhelm) */}
        <AnimatePresence>
          {result && (
            <motion.section
              id="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 scroll-mt-24"
            >
              {/* Clean Underline Report Tab Navigation */}
              <div className="mb-10 flex items-center justify-between gap-4 border-b border-[#e6e8ec]">
                <nav
                  role="tablist"
                  aria-label="Analysis report views"
                  className="flex items-center gap-6 overflow-x-auto sm:gap-8"
                >
                  {REPORT_TABS.map((tab) => {
                    const active = reportTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setReportTab(tab.id)}
                        className={cn(
                          'relative whitespace-nowrap pb-3.5 text-[13.5px] font-medium transition-colors',
                          active ? 'text-[#0a0d14]' : 'text-[#687082] hover:text-[#0a0d14]'
                        )}
                      >
                        <span>{tab.label}</span>
                        {tab.id === 'skills' && missing.length > 0 && (
                          <span className="ml-2 rounded-full bg-[#f6f7f9] px-1.5 py-0.5 font-mono text-[10px] text-[#525866]">
                            {missing.length}
                          </span>
                        )}
                        {active && (
                          <motion.span
                            layoutId="report-tab-line"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-blue-600"
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>

                <span className="hidden pb-3.5 font-mono text-[11px] text-[#9aa3b2] sm:inline">
                  PDF includes all tabs
                </span>
              </div>

              {/* Active Tab Panel */}
              <AnimatePresence mode="wait">
                {reportTab === 'overview' && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <ScoreOverview
                      result={result}
                      matched={matched}
                      missing={missing}
                      extra={extra}
                      strengths={strengths}
                      improvements={improvements}
                    />
                  </motion.div>
                )}

                {reportTab === 'skills' && (
                  <motion.div
                    key="tab-skills"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <SkillMatrix
                      matched={matched}
                      missing={missing}
                      extra={extra}
                      onNotify={notify}
                    />
                  </motion.div>
                )}

                {reportTab === 'roadmap' && (
                  <motion.div
                    key="tab-roadmap"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <LearningPathSection
                      missing={missing}
                      recs={recs}
                      interview={interview}
                      onNotify={notify}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <Footer onOpenExtension={() => setExtOpen(true)} />

      <MultiStepLoader loading={loading} />

      <ExtensionModal
        open={extOpen}
        onClose={() => setExtOpen(false)}
        onNotify={notify}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0a0d14] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg"
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-3.5 w-3.5 text-slate-300" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
