import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const BEAM_PATHS = [
  'M -120 80 C 180 40, 340 240, 680 180 S 1120 60, 1520 120',
  'M -100 180 C 220 120, 420 310, 760 240 S 1180 140, 1540 210',
  'M -140 290 C 160 260, 380 120, 720 200 S 1100 320, 1540 260',
  'M -80 390 C 260 350, 460 210, 820 280 S 1220 190, 1560 310',
  'M 40 -40 C 180 120, 520 140, 840 60 S 1180 260, 1480 420',
  'M 180 460 C 420 340, 640 80, 960 140 S 1260 340, 1560 160',
];

/**
 * Aceternity UI Background Beams (ui.aceternity.com/components/background-beams)
 * Minimal white/slate/blue live SVG beams gently sweeping behind content.
 */
export function BackgroundBeams({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_80%_70%_at_50%_35%,white_45%,transparent_100%)]',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {BEAM_PATHS.map((_, i) => (
            <linearGradient
              key={i}
              id={`beam-grad-${i}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
              <stop offset="45%" stopColor="#2563eb" stopOpacity={i % 2 === 0 ? '0.65' : '0.4'} />
              <stop offset="65%" stopColor="#0f172a" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* Faint base hairline paths */}
        {BEAM_PATHS.map((d, i) => (
          <path
            key={`base-${i}`}
            d={d}
            stroke="#cbd5e1"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
        ))}

        {/* Live traveling blue beam strokes */}
        {BEAM_PATHS.map((d, i) => (
          <motion.path
            key={`live-${i}`}
            d={d}
            stroke={`url(#beam-grad-${i})`}
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0.16, pathOffset: -0.2, opacity: 0 }}
            animate={{
              pathOffset: [-0.2, 1.15],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 5.5 + i * 1.1,
              repeat: Infinity,
              delay: i * 0.85,
              ease: 'linear',
            }}
          />
        ))}
      </svg>
    </div>
  );
}
