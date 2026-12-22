import { cn } from '../../lib/utils';

/**
 * Aceternity UI-inspired Moving Border Button.
 * Restrained black/blue aesthetic with a smooth subtle conic border sweep.
 */
export function MovingBorderButton({
  children,
  className,
  containerClassName,
  disabled = false,
  ...props
}) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'group relative inline-flex h-11 overflow-hidden rounded-xl p-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55',
        containerClassName
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="animate-border-beam absolute inset-[-180%] bg-[conic-gradient(from_90deg_at_50%_50%,#cbd5e1_0%,#2563eb_35%,#0f172a_65%,#cbd5e1_100%)]"
      />
      <span
        className={cn(
          'relative z-10 inline-flex h-full w-full items-center justify-center gap-2 rounded-[10.5px] bg-slate-900 px-5 text-sm font-medium text-white transition-colors duration-200 group-hover:bg-blue-600',
          className
        )}
      >
        {children}
      </span>
    </button>
  );
}
