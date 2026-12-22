import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI-inspired vertical Timeline component.
 * Minimal slate rail with crisp blue step indicators.
 */
export function Timeline({ items, className }) {
  if (!items?.length) return null;

  return (
    <div className={cn('relative space-y-0', className)}>
      {/* Continuous subtle vertical track */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-[15px] top-4 w-px bg-slate-200"
      />

      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex gap-4 pb-5 last:pb-0"
        >
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white font-mono text-[11px] font-semibold text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 group-hover:border-blue-300 group-hover:bg-blue-600 group-hover:text-white">
            {String(idx + 1).padStart(2, '0')}
          </div>

          <div className="flex-1 rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-3 text-[13.5px] leading-relaxed text-slate-700 transition-colors duration-200 group-hover:border-blue-200 group-hover:bg-blue-50/40 group-hover:text-slate-900">
            {item}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
