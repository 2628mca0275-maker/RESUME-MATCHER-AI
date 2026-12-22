import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI-inspired animated segmented Tabs with shared layoutId indicator.
 */
export function AnimatedTabs({
  tabs,
  activeTab,
  onChange,
  layoutId = 'active-tab-pill',
  className,
  size = 'md',
}) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-[13px]',
              isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', bounce: 0.18, duration: 0.36 }}
                className="absolute inset-0 rounded-lg bg-white shadow-[0_1px_2px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none',
                    isActive
                      ? 'bg-slate-100 text-slate-700'
                      : 'bg-slate-200/70 text-slate-500'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
