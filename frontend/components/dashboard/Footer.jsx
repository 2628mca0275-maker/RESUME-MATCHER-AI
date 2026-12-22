import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer({ onOpenExtension }) {
  return (
    <footer className="relative z-10 mt-auto w-full border-t border-[#e6e8ec] bg-[#fafafa]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0a0d14] text-white">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="text-[13px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
            Resume Matcher
          </span>
          <span className="text-[#cfd4de]">/</span>
          <span className="text-[13px] text-[#687082]">Built by Jatin Jangid</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-[#687082]"
        >
          <Link href="/" className="transition-colors hover:text-[#0a0d14]">
            Overview
          </Link>
          <Link href="/analyze" className="transition-colors hover:text-[#0a0d14]">
            Analyze
          </Link>
          {onOpenExtension && (
            <button
              type="button"
              onClick={onOpenExtension}
              className="transition-colors hover:text-[#0a0d14]"
            >
              Extension
            </button>
          )}
        </nav>

        <div className="font-mono text-[11px] text-[#8a92a2]">
          Groq · LangChain · FastAPI · Next.js
        </div>
      </div>
    </footer>
  );
}
