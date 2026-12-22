import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download, Globe, Loader2, X } from 'lucide-react';
import { API_URL } from '../../lib/api';

const STEPS = [
  'Download and extract the extension zip folder.',
  'Open chrome://extensions in Chrome or Brave.',
  'Enable Developer mode and click "Load unpacked".',
  'Open any LinkedIn job post and run one-click analysis.',
];

export function ExtensionModal({ open, onClose, onNotify }) {
  const [downloading, setDownloading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const res = await fetch(`${API_URL}/api/download-extension`);
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume-matcher-extension.zip';
      a.click();
      URL.revokeObjectURL(url);
      setDone(true);
      onNotify?.('Extension ZIP downloaded');
      setTimeout(() => setDone(false), 2600);
    } catch {
      onNotify?.(`Could not reach backend API (${API_URL}).`, 'error');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Chrome Extension
                  </h2>
                  <p className="text-xs text-slate-500">
                    Manifest V3 · GPT-OSS 120B · Full Audit
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mb-4 text-[13px] leading-relaxed text-slate-600">
              Capture job descriptions directly from LinkedIn and score them against your saved resume in one click.
            </p>

            <ol className="mb-6 space-y-2.5">
              {STEPS.map((step, i) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs text-slate-700"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
            >
              {done ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Downloaded</span>
                </>
              ) : downloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Preparing zip...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download Extension (.zip)</span>
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
