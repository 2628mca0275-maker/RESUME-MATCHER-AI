import Head from 'next/head';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Globe,
  Layers,
  ListChecks,
  MessageSquare,
  ShieldCheck,
  Target,
  Upload,
  Zap,
} from 'lucide-react';
import { Navbar } from '../components/dashboard/Navbar';
import { Footer } from '../components/dashboard/Footer';
import { ExtensionModal } from '../components/dashboard/ExtensionModal';
import { BackgroundBeams } from '../components/ui/background-beams';
import { FlipWords } from '../components/ui/flip-words';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { CardBody, CardContainer, CardItem } from '../components/ui/3d-card';
import { StickyScroll } from '../components/ui/sticky-scroll-reveal';
import { CompareSlider } from '../components/ui/compare-slider';
import { FocusCards } from '../components/ui/focus-cards';
import { InfiniteMovingCards } from '../components/ui/infinite-moving-cards';
import { PinContainer } from '../components/ui/3d-pin';
import { TracingBeam } from '../components/ui/tracing-beam';
import { Reveal } from '../components/ui/reveal';

const HERO_WORDS = [
  'any target role',
  'your dream team',
  'senior hiring bars',
  'modern ATS checks',
];

const LIVE_SAMPLES = {
  aiml: {
    label: 'AI / ML Engineer',
    score: 86,
    coverage: '75%',
    matched: ['Python', 'PyTorch', 'LangChain', 'FastAPI', 'Docker'],
    missing: ['vLLM Serving', 'Kafka', 'Weights & Biases'],
    extra: 'Redis · RAG Pipelines',
    tip: 'Add streaming TTFT / tokens-per-sec benchmarks for your LLM serving project.',
  },
  fullstack: {
    label: 'Full Stack Engineer',
    score: 91,
    coverage: '88%',
    matched: ['Next.js', 'TypeScript', 'PostgreSQL', 'FastAPI', 'Docker'],
    missing: ['Terraform', 'ECS Fargate'],
    extra: 'AWS Lambda · CI/CD',
    tip: 'Quantify frontend Core Web Vitals improvements and API p99 latency.',
  },
};

const WORKFLOW_CONTENT = [
  {
    num: '01',
    badge: 'Input & Parsing',
    title: 'Provide Job & Resume',
    description:
      'Paste any target job description alongside your resume text, or drag-and-drop a PDF resume (up to 10 MB) parsed cleanly via FastAPI and PyPDF.',
    visual: (
      <div className="space-y-4">
        <div className="rounded-xl border border-dashed border-blue-300 bg-blue-50/50 p-5 text-center">
          <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600 shadow-sm">
            <Upload className="h-5 w-5" />
          </div>
          <p className="text-xs font-semibold text-slate-900">resume_2026.pdf</p>
          <p className="mt-0.5 text-[11px] text-slate-500">4,280 characters extracted cleanly</p>
        </div>
        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-700">Target Role JD</span>
            <span className="font-mono text-blue-600">READY</span>
          </div>
          <div className="h-2 w-11/12 rounded-full bg-slate-200" />
          <div className="h-2 w-4/5 rounded-full bg-slate-200" />
          <div className="h-2 w-2/3 rounded-full bg-blue-200" />
        </div>
      </div>
    ),
  },
  {
    num: '02',
    badge: 'Inference Pipeline',
    title: 'Groq LLM Evaluation',
    description:
      'LangChain orchestrates strict schema-validated JSON evaluation using GPT-OSS 120B in Full Audit mode with adjustable temperature.',
    visual: (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-blue-300 bg-blue-50/70 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <div>
              <div className="font-mono text-xs font-semibold text-slate-900">
                openai/gpt-oss-120b
              </div>
              <div className="text-[11px] text-slate-500">Groq Reasoning Engine</div>
            </div>
          </div>
          <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-medium text-white">
            Active
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <span className="text-xs font-medium text-slate-700">Analysis Mode</span>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700 ring-1 ring-blue-200">
            Full Audit
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-xs text-white">
          <span className="font-mono text-[11px] text-slate-300">Structured JSON Schema</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-blue-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Validated
          </span>
        </div>
      </div>
    ),
  },
  {
    num: '03',
    badge: 'Actionable Output',
    title: 'Structured Skill-Gap Report',
    description:
      'Review your alignment percentage, searchable matched/missing/bonus skills matrix, strengths, step-by-step roadmap, and tailored interview questions.',
    visual: (
      <div className="space-y-4">
        <div className="flex items-end justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <span className="text-[11px] font-medium text-slate-500">Overall Match</span>
            <div className="text-3xl font-semibold tracking-tight text-slate-900">86%</div>
          </div>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700">
            Strong Match
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['Python', 'PyTorch', 'FastAPI', 'LangChain'].map((s) => (
            <span key={s} className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800">
              {s}
            </span>
          ))}
          {['vLLM', 'Kafka'].map((s) => (
            <span key={s} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">
              {s}
            </span>
          ))}
        </div>
        <div className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
            <span>Action roadmap prioritized by impact</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
            <span>Export PDF report or copy Markdown summary</span>
          </div>
        </div>
      </div>
    ),
  },
];

const FEATURE_CARDS = [
  {
    span: 'md:col-span-4',
    title: 'Precision Skill Mapping',
    description:
      'Separates exact matches, missing requirements, and bonus skills so you focus effort where it moves the needle.',
    tag: 'NLP Extraction',
    icon: <Target className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-4',
    title: 'GPT-OSS 120B Full Audit',
    description:
      'Powered exclusively by GPT-OSS 120B in Full Audit mode for deep, domain-faithful skill matching and zero guesswork.',
    tag: 'Full Audit',
    icon: <Cpu className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-4',
    title: 'PDF Resume Parsing',
    description:
      'Server-side PyPDF extraction with file-type validation, 10 MB limit guard, and instant character counts.',
    tag: 'FastAPI + PyPDF',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-6',
    title: 'Prioritized Action Roadmap',
    description:
      'Every missing requirement becomes a clear, role-specific step instead of vague generic resume tips.',
    tag: 'Timeline View',
    icon: <ListChecks className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-6',
    title: 'Tailored Interview Preparation',
    description:
      'Generates likely technical and situational prompts targeting the exact skill gaps found in your match audit.',
    tag: 'Gap-Aware Q&A',
    icon: <MessageSquare className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-4',
    title: 'Searchable Skills Matrix',
    description:
      'Filter by Matched, Missing, or Bonus competencies, search in real time, and click any pill to copy.',
    tag: 'Interactive',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-4',
    title: 'Chrome Extension (MV3)',
    description:
      'Analyze LinkedIn job postings directly in your browser with your resume saved locally.',
    tag: 'One-Click',
    icon: <Globe className="h-4 w-4" />,
  },
  {
    span: 'md:col-span-4',
    title: 'Private & Zero Sign-Up',
    description:
      'No account creation required. Export reports as print-ready PDF or copy a crisp Markdown summary anytime.',
    tag: 'Local-First',
    icon: <ShieldCheck className="h-4 w-4" />,
  },
];

const STACK_ROW_1 = [
  { name: 'Next.js 16', role: 'Frontend Framework' },
  { name: 'Tailwind CSS v4', role: 'Design System' },
  { name: 'Aceternity UI', role: 'Motion & 3D Primitives' },
  { name: 'Framer Motion', role: 'Scroll Choreography' },
  { name: 'Lenis', role: 'Smooth Inertia Scroll' },
  { name: 'Recharts', role: 'Data Visualization' },
];

const STACK_ROW_2 = [
  { name: 'FastAPI', role: 'Python REST API' },
  { name: 'LangChain', role: 'LLM Orchestration' },
  { name: 'Groq AI', role: 'Ultra-Fast Inference' },
  { name: 'GPT-OSS 120B', role: 'Full Audit Reasoning' },
  { name: 'PyPDF', role: 'PDF Text Parser' },
  { name: 'Chrome MV3', role: 'Browser Extension' },
];

export default function HomePage() {
  const [extOpen, setExtOpen] = useState(false);
  const [sampleKey, setSampleKey] = useState('aiml');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const sample = LIVE_SAMPLES[sampleKey];

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-[#0a0d14]">
      <Head>
        <title>Resume Matcher AI — Personalized Career Mentor</title>
        <meta
          name="description"
          content="Personalized Career Mentor AI with Skill Gap Analysis. Compare your resume against any job description with Groq AI, LangChain, and FastAPI."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Subtle dot canvas */}
      <div
        aria-hidden="true"
        className="bg-dot-minimal pointer-events-none fixed inset-0 z-0 [mask-image:radial-gradient(ellipse_at_top,white_45%,transparent_88%)]"
      />

      <Navbar
        activeRoute="home"
        showHomeLinks={true}
        onOpenExtension={() => setExtOpen(true)}
      />

      {/* ════════════════════════════════════════════════════════
          FULL-VIEWPORT HERO (Strictly 100svh minus 56px navbar)
          Nothing below peeks onto the initial screen!
          ════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-[#e6e8ec] bg-white">
        <BackgroundBeams />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>
            <span>Personalized Career Mentor AI · Live Groq Engine</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl md:text-[58px] md:leading-[1.08]"
          >
            Know exactly how your resume fits
            <br className="hidden sm:block" />{' '}
            <FlipWords words={HERO_WORDS} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-slate-600 sm:text-[17px]"
          >
            An AI-powered career mentor that compares your resume against real job descriptions to surface matched skills, missing gaps, prioritized action steps, and interview prep—all in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/analyze"
              className="group relative inline-flex h-11 overflow-hidden rounded-xl p-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              <span
                aria-hidden="true"
                className="animate-border-beam absolute inset-[-180%] bg-[conic-gradient(from_90deg_at_50%_50%,#cbd5e1_0%,#2563eb_35%,#0f172a_65%,#cbd5e1_100%)]"
              />
              <span className="relative z-10 inline-flex h-full items-center justify-center gap-2 rounded-[10.5px] bg-slate-900 px-6 text-sm font-medium text-white transition-colors duration-200 group-hover:bg-blue-600">
                <span>Analyze Resume</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setExtOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-5 text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)] backdrop-blur-sm transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <Globe className="h-4 w-4 text-slate-500" />
              <span>Chrome Extension</span>
            </button>
          </motion.div>

          {/* Key Project Facts (Stays cleanly inside opening 100svh viewport) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mx-auto mt-12 grid w-full max-w-2xl grid-cols-2 gap-6 border-t border-slate-200/80 pt-7 sm:grid-cols-4"
          >
            {[
              { value: 'GPT-OSS 120B', label: 'Groq Reasoning LLM' },
              { value: 'Full Audit', label: 'Deep Analysis Mode' },
              { value: '10 MB', label: 'PDF Upload Limit' },
              { value: '100%', label: 'Free · No Login' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-semibold tracking-tight text-slate-900">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Subtle bottom scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.4 }}
          className="relative z-10 mx-auto mb-5 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 shadow-sm transition-colors hover:border-blue-200 hover:text-blue-600"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </motion.a>
      </section>

      {/* ════════════════════════════════════════════════════════
          BELOW-THE-FOLD SCROLL EXPERIENCE (Powered by Aceternity UI)
          ════════════════════════════════════════════════════════ */}
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <TracingBeam className="space-y-24 sm:space-y-28">
          {/* 1. Aceternity ContainerScroll — 3D Un-Tilting Showcase */}
          <section id="about" className="scroll-mt-20">
            <ContainerScroll
              titleComponent={
                <>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    About the Project
                  </span>
                  <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Built to replace guesswork in job applications
                  </h2>
                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    <strong>Personalized Career Mentor AI</strong> combines structured prompt engineering, FastAPI PDF parsing, and fast Groq inference to evaluate how closely your experience aligns with any role—strictly grounded in the target job description.
                  </p>
                </>
              }
            >
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs font-medium text-slate-400">
                      Preview role:
                    </span>
                    {Object.entries(LIVE_SAMPLES).map(([key, val]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSampleKey(key)}
                        className={
                          sampleKey === key
                            ? 'rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors'
                            : 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900'
                        }
                      >
                        {val.label}
                      </button>
                    ))}
                  </div>

                  <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
                    <strong className="font-semibold text-slate-800">Action tip: </strong>
                    {sample.tip}
                  </p>

                  <Link
                    href="/analyze"
                    className="group inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-xs font-medium text-white transition-colors hover:bg-blue-600"
                  >
                    <span>Open Resume Analyzer</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                <div className="lg:col-span-7">
                  <CardContainer sensitivity={22}>
                    <CardBody className="rounded-2xl border border-slate-200 bg-slate-50/90 p-6 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)]">
                      <CardItem
                        translateZ={35}
                        className="flex w-full items-center justify-between border-b border-slate-200/80 pb-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-blue-600" />
                          <span className="text-xs font-semibold text-slate-900">
                            {sample.label} · Live Match Card
                          </span>
                        </div>
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                          {sample.coverage} COVERAGE
                        </span>
                      </CardItem>

                      <CardItem translateZ={55} className="mt-5 w-full">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-medium text-slate-500">
                            Alignment Score
                          </span>
                          <motion.span
                            key={sample.score}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl font-semibold tracking-tight tabular-nums text-slate-900"
                          >
                            {sample.score}%
                          </motion.span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <motion.div
                            initial={false}
                            animate={{ width: `${sample.score}%` }}
                            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full bg-blue-600"
                          />
                        </div>
                      </CardItem>

                      <CardItem translateZ={70} className="mt-5 flex w-full flex-wrap gap-1.5">
                        {sample.matched.map((s) => (
                          <span
                            key={s}
                            className="rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-medium text-blue-800 shadow-sm"
                          >
                            {s}
                          </span>
                        ))}
                        {sample.missing.map((s) => (
                          <span
                            key={s}
                            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white shadow-sm"
                          >
                            {s}
                          </span>
                        ))}
                      </CardItem>

                      <CardItem
                        translateZ={40}
                        className="mt-5 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-sm"
                      >
                        <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                          <span>Bonus: {sample.extra}</span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          Tilt in 3D
                        </span>
                      </CardItem>
                    </CardBody>
                  </CardContainer>
                </div>
              </div>
            </ContainerScroll>
          </section>

          {/* 2. Aceternity StickyScrollReveal — Interactive Workflow */}
          <section id="how-it-works" className="scroll-mt-24">
            <Reveal className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Workflow
                </span>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  How it works
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Scroll or click a step to preview the pipeline live.
              </p>
            </Reveal>

            <StickyScroll content={WORKFLOW_CONTENT} />
          </section>

          {/* 3. Aceternity Compare Slider — Before vs After Resume Impact */}
          <section id="compare" className="scroll-mt-24">
            <Reveal className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  Before &amp; After
                </span>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  See the optimization difference
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Hover or drag the slider to compare raw vs guided bullets.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <CompareSlider
                initialSliderPercentage={48}
                firstContent={
                  <div className="flex h-full w-full flex-col justify-between bg-slate-100 px-6 pb-6 pt-14 sm:px-10">
                    <div>
                      <div className="text-xs font-medium text-slate-500">Raw Resume Snapshot</div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-3xl font-semibold tracking-tight text-slate-700">54%</span>
                        <span className="text-xs font-medium text-slate-500">match score</span>
                      </div>
                      <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                        <li>• Worked on backend APIs and frontend pages.</li>
                        <li>• Used AI models in a college project.</li>
                        <li>• Deployed app using containers.</li>
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-500">
                        Missing: FastAPI latency
                      </span>
                      <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-500">
                        Missing: RAG metrics
                      </span>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="flex h-full w-full flex-col justify-between bg-white px-6 pb-6 pt-14 sm:px-10">
                    <div>
                      <div className="text-xs font-medium text-blue-600">Guided Resume Snapshot</div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-3xl font-semibold tracking-tight text-slate-900">89%</span>
                        <span className="text-xs font-medium text-blue-600">strong match</span>
                      </div>
                      <ul className="mt-5 space-y-2.5 text-sm text-slate-800">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>Built async <strong>FastAPI</strong> services handling 250k+ users at <strong>&lt;50ms p99</strong>.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>Shipped <strong>LangChain RAG</strong> pipeline cutting hallucination by <strong>42%</strong>.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>Containerized microservices with <strong>Docker</strong> and CI/CD pipelines.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                        Keywords aligned
                      </span>
                      <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                        Metrics quantified
                      </span>
                    </div>
                  </div>
                }
              />
            </Reveal>
          </section>

          {/* 4. Aceternity FocusCards — Interactive Feature Grid */}
          <section id="features" className="scroll-mt-24">
            <Reveal className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Capabilities
                </span>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Everything included
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Hover any card to focus on it.
              </p>
            </Reveal>

            <FocusCards cards={FEATURE_CARDS} />
          </section>

          {/* 5. Dual Opposite-Direction Infinite Moving Cards */}
          <section id="stack" className="scroll-mt-24">
            <Reveal className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Architecture
                </span>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Technology stack
                </h2>
              </div>
              <span className="text-xs text-slate-400">Hover any row to pause</span>
            </Reveal>

            <Reveal delay={0.06} className="space-y-1">
              <InfiniteMovingCards items={STACK_ROW_1} speed="normal" direction="left" />
              <InfiniteMovingCards items={STACK_ROW_2} speed="slow" direction="right" />
            </Reveal>
          </section>

          {/* 6. Aceternity 3D Pin CTA */}
          <Reveal className="pt-2">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                Try It Live
              </span>
              <h2 className="mt-1 text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Ready to evaluate your resume?
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Hover the 3D card below or click directly to open the analyzer.
              </p>
            </div>

            <PinContainer
              title="Open /analyze →"
              href="/analyze"
              containerClassName="mx-auto mt-2 max-w-2xl"
              className="bg-slate-900 text-white group-hover/pin:border-blue-500/60"
            >
              <div className="flex flex-col items-center justify-between gap-5 py-4 text-center sm:flex-row sm:text-left">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    GROQ AI READY
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    Launch Resume Analyzer
                  </h3>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-300">
                    Paste a job description, upload a PDF resume, and receive a full structured match report in seconds.
                  </p>
                </div>

                <span className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-slate-900 transition-colors group-hover/pin:bg-blue-600 group-hover/pin:text-white">
                  <span>Analyze Now</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </PinContainer>
          </Reveal>
        </TracingBeam>
      </main>

      <Footer onOpenExtension={() => setExtOpen(true)} />

      <ExtensionModal
        open={extOpen}
        onClose={() => setExtOpen(false)}
        onNotify={notify}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-lg"
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-3.5 w-3.5 text-slate-300" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
