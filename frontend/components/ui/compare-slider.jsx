import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Compare Slider (ui.aceternity.com/components/compare)
 * Interactive drag/hover slider comparing a raw resume vs an AI-optimized resume.
 */
export function CompareSlider({
  firstContent,
  secondContent,
  initialSliderPercentage = 50,
  className,
}) {
  const [sliderX, setSliderX] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const updateFromClientX = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderX(Math.max(6, Math.min(94, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setIsDragging(true);
        updateFromClientX(e.clientX);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (isDragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      onMouseMove={(e) => {
        if (!isDragging) updateFromClientX(e.clientX);
      }}
      className={cn(
        'relative h-[320px] w-full cursor-col-resize select-none overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-28px_rgba(15,23,42,0.18)] sm:h-[300px]',
        className
      )}
    >
      {/* Right / Under Layer: After Optimization */}
      <div className="absolute inset-0 h-full w-full">
        {secondContent}
      </div>

      {/* Left / Clipped Layer: Before Optimization */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderX}% 0 0)` }}
      >
        {firstContent}
      </div>

      {/* Vertical crisp blue hairline divider */}
      <div
        style={{ left: `${sliderX}%` }}
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-blue-600 shadow-[0_0_16px_rgba(37,99,235,0.45)]"
      >
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-md">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Minimal top labels */}
      <span className="pointer-events-none absolute left-4 top-3 z-10 rounded-full border border-slate-200 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
        Before · Raw
      </span>
      <span className="pointer-events-none absolute right-4 top-3 z-10 rounded-full border border-blue-200 bg-blue-50/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700">
        After · Optimized
      </span>
    </div>
  );
}
