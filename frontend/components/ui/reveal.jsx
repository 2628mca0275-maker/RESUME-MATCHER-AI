import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Clean scroll-reveal wrapper using Framer Motion whileInView.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.55,
  blur = true,
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{
        opacity: 0,
        y,
        ...(blur ? { filter: 'blur(4px)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(blur ? { filter: 'blur(0px)' } : {}),
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration, delay, ease: EASE }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}

/**
 * Staggered scroll-reveal container.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Child item inside RevealGroup.
 */
export function RevealItem({ children, className, y = 20 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, filter: 'blur(3px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.5, ease: EASE },
        },
      }}
      className={cn('h-full', className)}
    >
      {children}
    </motion.div>
  );
}
