import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI-inspired Card Hover Effect.
 * Smoothly slides a subtle gray/blue highlight behind the hovered KPI card.
 */
export function HoverEffect({ items, className }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4',
        className
      )}
    >
      {items.map((item, idx) => (
        <div
          key={item.id || item.title}
          className="group relative block h-full w-full p-1"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-[20px] bg-blue-50/80 ring-1 ring-blue-100"
                layoutId="kpiHoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.16 } }}
                exit={{ opacity: 0, transition: { duration: 0.16, delay: 0.06 } }}
              />
            )}
          </AnimatePresence>

          <div className="relative z-10 flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-200 group-hover:border-blue-200">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">
                {item.title}
              </span>
              {item.icon && (
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-600 ring-1 ring-slate-200/80 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:ring-blue-200">
                  {item.icon}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span
                className={cn(
                  'text-3xl font-semibold tracking-tight tabular-nums text-slate-900',
                  item.valueClass
                )}
              >
                {item.value}
              </span>
              {item.meta && (
                <span className="text-xs font-medium text-slate-400">
                  {item.meta}
                </span>
              )}
            </div>

            {typeof item.progress === 'number' && (
              <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className={cn('h-full rounded-full bg-blue-600', item.barClass)}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.max(2, item.progress))}%` }}
                  transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
