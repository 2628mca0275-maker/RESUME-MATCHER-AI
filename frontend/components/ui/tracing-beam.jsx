import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Tracing Beam (ui.aceternity.com/components/tracing-beam)
 * Live scroll-linked vertical blue progress rail alongside page content.
 */
export function TracingBeam({ children, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const beamScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={cn('relative mx-auto w-full', className)}>
      {/* Desktop subtle vertical beam rail — only on wide screens so it never crowds content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-9 bottom-6 top-6 hidden flex-col items-center 2xl:flex"
      >
        <div className="relative flex h-4 w-4 items-center justify-center rounded-full border border-blue-200 bg-white shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
        </div>
        <div className="relative mt-1 w-px flex-1 overflow-hidden bg-slate-200">
          <motion.div
            style={{ scaleY: beamScaleY, transformOrigin: 'top' }}
            className="h-full w-full bg-gradient-to-b from-blue-600 via-blue-500 to-slate-900"
          />
        </div>
      </div>

      {children}
    </div>
  );
}
