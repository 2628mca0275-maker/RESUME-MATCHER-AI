import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';

const DEFAULT_STEPS = [
  { text: 'Parsing resume structure and target role requirements', delay: 900 },
  { text: 'Extracting hard skills, tools, and transferable signals', delay: 2200 },
  { text: 'Scoring alignment and identifying critical gaps', delay: 3800 },
  { text: 'Generating prioritized roadmap and interview prompts', delay: 5400 },
];

/**
 * Aceternity UI-inspired MultiStepLoader overlay.
 * Clean minimal white/gray/blue aesthetic — zero heavy graphics.
 */
export function MultiStepLoader({ loading, steps = DEFAULT_STEPS }) {
  const [current, setCurrent] = useState(0);
  const [elapsed, setElapsed] = useState('0.0');

  useEffect(() => {
    if (!loading) {
      setCurrent(0);
      setElapsed('0.0');
      return;
    }

    const start = performance.now();
    const timers = steps.map((s, idx) =>
      setTimeout(() => setCurrent(idx + 1), s.delay)
    );
    const interval = setInterval(() => {
      setElapsed(((performance.now() - start) / 1000).toFixed(1));
    }, 100);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, [loading, steps]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/85 px-4 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18)]"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Analyzing resume match
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                {elapsed}s
              </span>
            </div>

            <div className="space-y-3.5">
              {steps.map((step, idx) => {
                const done = current > idx;
                const active = current === idx;
                return (
                  <motion.div
                    key={step.text}
                    initial={{ opacity: 0.4, x: -4 }}
                    animate={{
                      opacity: done || active ? 1 : 0.42,
                      x: 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className={
                        done
                          ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white'
                          : active
                            ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-blue-600 bg-blue-50'
                            : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white'
                      }
                    >
                      {done ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      ) : null}
                    </span>
                    <span
                      className={
                        active
                          ? 'text-[13px] font-medium text-slate-900'
                          : done
                            ? 'text-[13px] text-slate-600'
                            : 'text-[13px] text-slate-400'
                      }
                    >
                      {step.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
