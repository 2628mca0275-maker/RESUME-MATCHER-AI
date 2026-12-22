import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Container Scroll Animation
 * (ui.aceternity.com/components/container-scroll-animation)
 * Scroll-driven 3D perspective tilt that smoothly straightens as you scroll into view.
 */
export function ContainerScroll({ titleComponent, children, className }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateX = useTransform(scrollYProgress, [0.05, 0.42, 0.85], [22, 0, -4]);
  const scale = useTransform(scrollYProgress, [0.05, 0.42, 0.85], [0.93, 1, 0.99]);
  const translateY = useTransform(scrollYProgress, [0.05, 0.42], [44, 0]);
  const titleY = useTransform(scrollYProgress, [0.0, 0.4], [28, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.0, 0.25], [0.25, 1]);

  return (
    <div
      ref={containerRef}
      className={cn('relative mx-auto w-full py-10 md:py-16', className)}
    >
      <div
        className="relative w-full"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          {titleComponent}
        </motion.div>

        <motion.div
          style={{
            rotateX,
            scale,
            y: translateY,
            transformOrigin: 'center bottom',
          }}
          className="mx-auto w-full max-w-5xl rounded-[28px] border border-slate-300/80 bg-slate-900 p-2 shadow-[0_32px_80px_-24px_rgba(15,23,42,0.28)] sm:p-3"
        >
          {/* Minimal browser chrome header */}
          <div className="mb-2 flex items-center justify-between px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            </div>
            <div className="rounded-md bg-slate-800 px-3 py-0.5 font-mono text-[10px] text-slate-400">
              resume-matcher.ai/analyze
            </div>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
          </div>

          <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
