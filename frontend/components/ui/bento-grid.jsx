import { cn } from '../../lib/utils';

export function BentoGrid({ className, children }) {
  return (
    <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-12', className)}>
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  icon,
  headerAction,
  children,
}) {
  return (
    <div
      className={cn(
        'group/bento flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_30px_-18px_rgba(37,99,235,0.18)]',
        className
      )}
    >
      {(title || description || headerAction) && (
        <div className={cn('flex items-start justify-between gap-4', children ? 'mb-5' : 'mb-0')}>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              {icon && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors duration-200 group-hover/bento:border-blue-200 group-hover/bento:bg-blue-50 group-hover/bento:text-blue-600">
                  {icon}
                </span>
              )}
              {title && (
                <h3 className="text-[15px] font-semibold tracking-tight text-slate-900 transition-transform duration-200 group-hover/bento:translate-x-0.5">
                  {title}
                </h3>
              )}
            </div>
            {description && (
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-500">
                {description}
              </p>
            )}
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      )}
      {children && <div className="flex-1">{children}</div>}
    </div>
  );
}
