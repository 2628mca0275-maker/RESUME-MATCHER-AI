import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Sticky Scroll Reveal
 * (ui.aceternity.com/components/sticky-scroll-reveal)
 * Highlights active workflow steps on scroll while morphing a sticky right preview panel.
 */
export function StickyScroll({ content, className }) {
  const [activeCard, setActiveCard] = useState(0);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 62%', 'end 55%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = content.length;
    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    setActiveCard(idx);
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start',
        className
      )}
    >
      {/* Left scrolling steps */}
      <div className="space-y-4 lg:col-span-6 lg:space-y-6">
        {content.map((item, idx) => {
          const isActive = activeCard === idx;
          return (
            <button
              key={item.num || item.title}
              type="button"
              onClick={() => setActiveCard(idx)}
              className={cn(
                'block w-full rounded-2xl border p-6 text-left transition-all duration-300 lg:min-h-[190px] lg:p-8',
                isActive
                  ? 'border-blue-200 bg-white opacity-100 shadow-[0_18px_42px_-22px_rgba(37,99,235,0.22)]'
                  : 'border-slate-200/80 bg-white/60 opacity-55 hover:opacity-85'
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[11px] font-semibold transition-colors duration-300',
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  )}
                >
                  {item.num}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Step {item.num} of 0{content.length}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {/* Active indicator bar */}
              <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={false}
                  animate={{ width: isActive ? '100%' : '0%' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-blue-600"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right sticky dynamic preview panel */}
      <div className="lg:sticky lg:top-24 lg:col-span-6">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.18)] sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {content[activeCard]?.badge || `Step 0${activeCard + 1}`}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {content.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i === activeCard ? 'w-6 bg-blue-600' : 'w-1.5 bg-slate-200'
                  )}
                />
              ))}
            </div>
          </div>

          <div className="min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard}
                initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                {content[activeCard]?.visual}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
