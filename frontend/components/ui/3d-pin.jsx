import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI 3D Pin Container (ui.aceternity.com/components/3d-pin)
 * Tilts into 3D perspective on hover with a floating pill beacon and pulsing rings.
 */
export function PinContainer({
  children,
  title,
  href = '/analyze',
  className,
  containerClassName,
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'group/pin relative z-20 block w-full cursor-pointer',
        containerClassName
      )}
    >
      <div
        style={{ perspective: '1000px' }}
        className="relative flex w-full items-center justify-center pb-8 pt-16"
      >
        <div
          style={{
            transform: hovered
              ? 'rotateX(36deg) scale(0.92)'
              : 'rotateX(0deg) scale(1)',
          }}
          className={cn(
            'relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12)] transition-all duration-500 ease-out group-hover/pin:border-blue-300',
            className
          )}
        >
          {children}
        </div>
      </div>

      {/* Floating 3D Pin Perspective Badge */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300',
          hovered ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="relative flex h-full w-full flex-col items-center justify-start pt-1">
          <div className="relative z-40 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-slate-900 px-4 py-1 text-xs font-medium text-white shadow-lg ring-1 ring-blue-500/20">
            <span>{title}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          </div>

          {/* Vertical glowing blue stem */}
          <div className="relative flex flex-col items-center">
            <div className="h-20 w-px bg-gradient-to-b from-blue-600 via-blue-500/70 to-transparent" />
            <div className="relative -mt-1 flex items-center justify-center">
              <span className="absolute h-2 w-2 rounded-full bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.85)]" />
              {[0, 0.9, 1.8].map((delay) => (
                <motion.span
                  key={delay}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={
                    hovered
                      ? { scale: [0.4, 2.4, 3.2], opacity: [0, 0.45, 0] }
                      : { scale: 0.4, opacity: 0 }
                  }
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    delay,
                    ease: 'easeOut',
                  }}
                  className="absolute h-10 w-10 rounded-full border border-blue-500/40 bg-blue-500/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
