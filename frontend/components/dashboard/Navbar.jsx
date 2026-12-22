import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Globe, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Navbar({
  activeRoute = 'home',
  onOpenExtension,
  showHomeLinks = false,
}) {
  const { scrollY, scrollYProgress } = useScroll();
  const [showProgress, setShowProgress] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const check = (y) => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight > 40;
      setScrolled(y > 8);
      setShowProgress(scrollable && y > 8);
    };
    check(window.scrollY);
    const unsubscribe = scrollY.on('change', check);
    const onResize = () => check(window.scrollY);
    window.addEventListener('resize', onResize);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', onResize);
    };
  }, [scrollY]);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 w-full transition-colors duration-200',
        scrolled
          ? 'border-b border-[#e6e8ec] bg-white/90 backdrop-blur-md'
          : 'border-b border-[#e6e8ec]/60 bg-white/80 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0a0d14] text-white transition-colors duration-200 group-hover:bg-blue-600">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#0a0d14]">
              Resume Matcher
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 sm:flex">
            {[
              { id: 'home', href: '/', label: 'Overview' },
              { id: 'analyze', href: '/analyze', label: 'Analyze' },
            ].map((item) => {
              const active = activeRoute === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'relative py-1 text-[13px] font-medium transition-colors',
                    active ? 'text-[#0a0d14]' : 'text-[#687082] hover:text-[#0a0d14]'
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0a0d14]"
                    />
                  )}
                </Link>
              );
            })}

            {showHomeLinks && (
              <>
                <span className="h-3.5 w-px bg-[#e6e8ec]" aria-hidden="true" />
                <a
                  href="#how-it-works"
                  className="text-[13px] font-medium text-[#687082] transition-colors hover:text-[#0a0d14]"
                >
                  Workflow
                </a>
                <a
                  href="#features"
                  className="text-[13px] font-medium text-[#687082] transition-colors hover:text-[#0a0d14]"
                >
                  Features
                </a>
                <a
                  href="#stack"
                  className="text-[13px] font-medium text-[#687082] transition-colors hover:text-[#0a0d14]"
                >
                  Stack
                </a>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {activeRoute === 'analyze' && (
            <Link
              href="/"
              className="text-[13px] font-medium text-[#687082] transition-colors hover:text-[#0a0d14] sm:hidden"
            >
              Home
            </Link>
          )}

          <button
            type="button"
            onClick={onOpenExtension}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[13px] font-medium text-[#3d4454] transition-colors hover:border-[#cfd4de] hover:text-[#0a0d14]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8a92a2]" />
            <span className="hidden sm:inline">Extension</span>
          </button>

          {activeRoute !== 'analyze' && (
            <Link
              href="/analyze"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0a0d14] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
            >
              <span>Analyze Resume</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          opacity: showProgress ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-blue-600 transition-opacity duration-200"
      />
    </header>
  );
}
