import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { buildLearningRoadmap } from '../../lib/learningResources';
import { cn } from '../../lib/utils';

/**
 * Unified Evolution Roadmap + Interview Preparation view.
 * Eliminates duplicate roadmaps and nested card soup.
 */
export function LearningPathSection({
  missing = [],
  recs = [],
  interview = [],
  onNotify,
}) {
  const roadmap = useMemo(() => buildLearningRoadmap(missing, recs), [missing, recs]);
  const totalTasks = useMemo(
    () => roadmap.reduce((acc, p) => acc + p.tasks.length, 0),
    [roadmap]
  );

  const [completed, setCompleted] = useState({});
  const [openIdx, setOpenIdx] = useState(0);

  const toggleTask = (key) => {
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const doneCount = Object.values(completed).filter(Boolean).length;
  const progressPct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 0;

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      onNotify?.(label);
    } catch {
      onNotify?.('Clipboard unavailable', 'error');
    }
  }

  return (
    <div className="space-y-12">
      {/* 1. Unified Interactive Learning & Evolution Roadmap */}
      <div>
        <div className="flex flex-col justify-between gap-4 border-b border-[#e6e8ec] pb-5 sm:flex-row sm:items-end">
          <div>
            <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#0a0d14]">
              Learning &amp; Evolution Roadmap
            </h3>
            <p className="mt-1 text-[13px] text-[#687082]">
              Week-by-week plan combining your skill gaps and prioritized recommendations.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-36">
              <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#8a92a2]">
                  {doneCount}/{totalTasks}
                </span>
                <span className="font-semibold text-blue-600">{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6e8ec]">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-blue-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean editorial horizontal-split phase rows */}
        <div className="divide-y divide-[#e6e8ec]">
          {roadmap.map((phase, pIdx) => {
            const phaseDone = phase.tasks.every((_, tIdx) => completed[`${phase.id}-${tIdx}`]);
            return (
              <div
                key={phase.id}
                className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-semibold transition-colors',
                        phaseDone
                          ? 'bg-blue-600 text-white'
                          : 'bg-[#f6f7f9] text-[#525866] ring-1 ring-[#e6e8ec]'
                      )}
                    >
                      {phaseDone ? <Check className="h-3 w-3" strokeWidth={3} /> : `0${pIdx + 1}`}
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-blue-600">
                      {phase.phase}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
                    {phase.title}
                  </h4>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#687082]">
                    {phase.focus}
                  </p>
                  {phase.skills?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {phase.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#f6f7f9] px-2.5 py-0.5 text-[11px] font-medium text-[#3d4454]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="divide-y divide-[#f1f2f5] lg:col-span-8">
                  {phase.tasks.map((task, tIdx) => {
                    const key = `${phase.id}-${tIdx}`;
                    const checked = Boolean(completed[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleTask(key)}
                        className="group flex w-full items-start gap-3.5 py-3.5 text-left transition-colors first:pt-0 last:pb-0"
                      >
                        <span
                          className={cn(
                            'mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors',
                            checked
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-[#cfd4de] bg-white group-hover:border-blue-500'
                          )}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        <span
                          className={cn(
                            'text-[13.5px] leading-[1.6] transition-colors',
                            checked
                              ? 'text-[#9aa3b2] line-through'
                              : 'text-[#2b313f] group-hover:text-[#0a0d14]'
                          )}
                        >
                          {task}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Clean Interview Preparation Accordion */}
      {interview.length > 0 && (
        <div className="border-t border-[#e6e8ec] pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#0a0d14]">
                Interview Preparation
              </h3>
              <p className="mt-1 text-[13px] text-[#687082]">
                Targeted questions based on your detected skill gaps.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                copyText(
                  interview.map((q, i) => `${i + 1}. ${q}`).join('\n'),
                  'Copied all interview questions'
                )
              }
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12px] font-medium text-[#3d4454] transition-colors hover:bg-[#f6f7f9]"
            >
              <Copy className="h-3.5 w-3.5 text-[#8a92a2]" />
              <span>Copy All</span>
            </button>
          </div>

          <div className="divide-y divide-[#e6e8ec] border-y border-[#e6e8ec]">
            {interview.map((question, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-start justify-between gap-4 py-4.5 text-left transition-colors hover:bg-[#fafafa] sm:px-2"
                  >
                    <span className="flex items-start gap-4 text-[14px] font-medium leading-[1.55] text-[#0a0d14]">
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-medium text-blue-600">
                        Q{idx + 1}
                      </span>
                      <span>{question}</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        'mt-1 h-4 w-4 shrink-0 text-[#9aa3b2] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#0a0d14]'
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 pl-9 pr-2">
                          <p className="max-w-2xl text-[13px] leading-[1.6] text-[#687082]">
                            Structure your response with context, architectural trade-offs, failure modes, and a measurable outcome.
                          </p>
                          <button
                            type="button"
                            onClick={() => copyText(question, 'Copied question')}
                            className="inline-flex h-7 items-center gap-1 rounded-md border border-[#e6e8ec] bg-white px-2.5 text-[11px] font-medium text-[#3d4454] transition-colors hover:border-[#cfd4de] hover:text-[#0a0d14]"
                          >
                            <Copy className="h-3 w-3 text-[#8a92a2]" />
                            Copy
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
