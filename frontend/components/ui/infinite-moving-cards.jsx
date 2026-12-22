import { cn } from '../../lib/utils';

/**
 * Aceternity UI Infinite Moving Cards (ui.aceternity.com/components/infinite-moving-cards)
 * Seamless GPU marquee with edge fade masks and pause-on-hover.
 */
export function InfiniteMovingCards({
  items,
  direction = 'left',
  speed = 'normal',
  pauseOnHover = true,
  className,
}) {
  const durationMap = {
    fast: '20s',
    normal: '34s',
    slow: '52s',
  };

  return (
    <div
      className={cn(
        'group/marquee relative z-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]',
        className
      )}
    >
      <div
        className={cn(
          'animate-marquee flex w-max shrink-0 gap-3 py-2',
          direction === 'right' && 'marquee-reverse',
          pauseOnHover && 'group-hover/marquee:[animation-play-state:paused]'
        )}
        style={{ '--marquee-duration': durationMap[speed] || '34s' }}
      >
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex w-[190px] shrink-0 flex-col justify-between rounded-xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-200 hover:border-blue-300 hover:bg-blue-50/30"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-slate-900">
                {item.name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600/70" />
            </div>
            <span className="mt-1 text-[11px] text-slate-500">
              {item.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
