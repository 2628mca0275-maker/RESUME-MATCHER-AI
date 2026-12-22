import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Focus Cards (ui.aceternity.com/components/focus-cards)
 * Hovering highlights the active card while softly softening surrounding cards.
 */
export function FocusCards({ cards, className }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-12', className)}>
      {cards.map((card, idx) => {
        const isActive = hovered === idx;
        const isDimmed = hovered !== null && hovered !== idx;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20, filter: 'blur(3px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              'group flex h-full flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300',
              card.span,
              isActive
                ? '-translate-y-1 border-blue-300 shadow-[0_20px_42px_-20px_rgba(37,99,235,0.22)]'
                : 'border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
              isDimmed && 'scale-[0.985] opacity-55 blur-[0.8px]'
            )}
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200',
                    isActive
                      ? 'border-blue-200 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  )}
                >
                  {card.icon}
                </span>
                <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">
                  {card.title}
                </h3>
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500">
                {card.description}
              </p>
            </div>
            {card.tag && (
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {card.tag}
                </span>
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-colors duration-200',
                    isActive ? 'bg-blue-600' : 'bg-slate-200'
                  )}
                />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
