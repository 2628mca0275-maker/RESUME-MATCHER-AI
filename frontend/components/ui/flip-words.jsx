import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI Flip Words (ui.aceternity.com/components/flip-words)
 * Smooth live word rotation with subtle blur-slide transition and stable alignment.
 */
export function FlipWords({ words, duration = 2800, className }) {
  const [index, setIndex] = useState(0);

  const nextWord = useCallback(() => {
    setIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    const timer = setInterval(nextWord, duration);
    return () => clearInterval(timer);
  }, [nextWord, duration]);

  const current = words[index];

  return (
    <span className="relative inline-flex min-h-[1.2em] items-center justify-center overflow-hidden px-1 align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className={cn('inline-block whitespace-nowrap text-blue-600', className)}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
