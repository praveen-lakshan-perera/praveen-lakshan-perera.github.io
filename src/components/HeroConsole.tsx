import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  AudioLines,
  BrainCircuit,
  Briefcase,
  Code2,
  Cpu,
  FileCheck2,
  Film,
  HardDrive,
  Image as ImageIcon,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Workflow,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Monogram } from './Monogram';
import { SpotlightCard } from './SpotlightCard';

type ShowcaseMode = 'clervyn' | 'lexora' | 'ai';

const MODES: {
  id: ShowcaseMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  subtitle: string;
  href: string;
  external: boolean;
  cta: string;
}[] = [
  {
    id: 'clervyn',
    label: 'CLERVYN',
    icon: Cpu,
    eyebrow: 'Native Windows · .NET 8 WPF',
    title: 'Storage Intelligence & Telemetry',
    subtitle: '14 Native Modules · 55+ Safe Caches · Live CPU & NVMe S.M.A.R.T.',
    href: '#projects',
    external: false,
    cta: 'Inspect CLERVYN',
  },
  {
    id: 'lexora',
    label: 'Lexora Apps',
    icon: LayoutGrid,
    eyebrow: 'Browser Productivity Suite',
    title: '34+ Instant Creator Tools',
    subtitle: 'Zero Uploads · Client-Side Processing · Media, Dev & File Workflows',
    href: 'https://apps.lexoratech.com/',
    external: true,
    cta: 'Open Lexora Apps',
  },
  {
    id: 'ai',
    label: 'Agentic AI',
    icon: Sparkles,
    eyebrow: 'Next-Gen Product Engineering',
    title: 'MCP & Generative Interfaces',
    subtitle: 'Context-Aware Reasoning · Tool Calling · Adaptive Luxury UX',
    href: '#ai-engineering',
    external: false,
    cta: 'Explore AI Focus',
  },
];

function useSriLankaTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime('GMT+5:30');
      }
    };
    format();
    const timer = window.setInterval(format, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

function ClervynStageVisual() {
  const metrics = [
    {
      icon: Thermometer,
      label: 'NVMe S.M.A.R.T.',
      value: 'Live IOCTL °C',
      iconStyle:
        'bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
    },
    {
      icon: HardDrive,
      label: 'Verified Sweep',
      value: '55+ Safe Targets',
      iconStyle:
        'bg-amber-500/15 text-amber-700 dark:bg-brand-gold/20 dark:text-brand-gold-2',
    },
    {
      icon: ShieldCheck,
      label: 'Privacy Engine',
      value: '100% Offline',
      iconStyle:
        'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
    },
  ];

  return (
    <div className="relative grid h-[214px] items-center gap-4 overflow-hidden rounded-[24px] border border-slate-900/[0.08] bg-gradient-to-br from-[#f4f7ff] via-white to-[#eef3ff] p-4 dark:border-white/10 dark:from-[#0a142d] dark:via-[#0d1936] dark:to-[#071024] sm:grid-cols-[164px_1fr]">
      {/* Bespoke 3D Frosted Glass & Gold Hardware Render */}
      <div className="relative mx-auto h-[164px] w-[164px] overflow-hidden rounded-[20px] border border-slate-900/[0.08] bg-[#f4f7ff] shadow-[0_14px_34px_rgba(30,58,138,0.14)] dark:border-white/15">
        <img
          src="/showcase/clervyn-3d.jpg"
          alt="CLERVYN 3D Storage Intelligence Sunburst And NVMe Hardware Render"
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-2 left-2 rounded-full border border-white/70 bg-white/85 px-2 py-0.5 font-mono text-[0.62rem] font-extrabold text-brand-navy shadow-sm backdrop-blur-md">
          14 Modules
        </span>
      </div>

      {/* Icon-Rich Telemetry Rows */}
      <div className="flex flex-col gap-2.5">
        {metrics.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="flex items-center justify-between gap-2.5 rounded-2xl border border-slate-900/[0.07] bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(15,23,42,0.04)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.05] dark:shadow-none"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${row.iconStyle}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-bold text-slate-500 dark:text-slate-400">
                    {row.label}
                  </span>
                  <strong className="block text-[0.76rem] font-extrabold text-brand-navy dark:text-white">
                    {row.value}
                  </strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LexoraStageVisual() {
  const tools = [
    {
      name: 'Image Studio',
      badge: 'Edit & Compress',
      icon: ImageIcon,
      gradient: 'from-blue-600 to-cyan-500',
    },
    {
      name: 'Video Suite',
      badge: 'Trim & Convert',
      icon: Film,
      gradient: 'from-indigo-600 to-violet-500',
    },
    {
      name: 'Audio Lab',
      badge: 'Clean & Mix',
      icon: AudioLines,
      gradient: 'from-amber-500 to-yellow-400',
    },
    {
      name: 'Dev Utils',
      badge: 'JSON · JWT · Regex',
      icon: Code2,
      gradient: 'from-slate-800 to-blue-700',
    },
    {
      name: 'File Tools',
      badge: 'PDF & Docs',
      icon: FileCheck2,
      gradient: 'from-emerald-600 to-teal-500',
    },
    {
      name: 'Career Kit',
      badge: 'Resume & ATS',
      icon: Briefcase,
      gradient: 'from-purple-600 to-pink-500',
    },
  ];

  return (
    <div className="relative flex h-[214px] flex-col justify-between overflow-hidden rounded-[24px] border border-slate-900/[0.08] bg-gradient-to-br from-[#f4f7ff] via-white to-[#f6f3ff] p-4 dark:border-white/10 dark:from-[#0c1130] dark:via-[#11153a] dark:to-[#080d24]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-600/15 bg-indigo-600/10 px-2.5 py-0.5 font-mono text-[0.66rem] font-extrabold text-indigo-800 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-200">
          <LayoutGrid className="h-3 w-3 text-brand-gold" />
          apps.lexoratech.com
        </span>
        <span className="inline-flex items-center gap-1 text-[0.68rem] font-extrabold text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy-First
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {tools.map((tool, i) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="flex items-center gap-2 rounded-2xl border border-slate-900/[0.07] bg-white/90 p-2.5 shadow-[0_6px_16px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none"
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${tool.gradient} text-white shadow-sm`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <strong className="block truncate text-[0.71rem] font-extrabold text-brand-navy dark:text-white">
                  {tool.name}
                </strong>
                <span className="block truncate text-[0.6rem] font-semibold text-slate-500 dark:text-slate-400">
                  {tool.badge}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function AiStageVisual() {
  const stages = [
    {
      icon: BrainCircuit,
      title: 'Agentic Reasoning',
      detail: 'Multi-Step Planning',
      iconStyle:
        'bg-blue-600/15 text-brand-blue dark:bg-blue-400/15 dark:text-blue-300',
    },
    {
      icon: Workflow,
      title: 'MCP Tool Graph',
      detail: 'Live Context & APIs',
      iconStyle:
        'bg-amber-500/15 text-amber-700 dark:bg-brand-gold/20 dark:text-brand-gold-2',
    },
    {
      icon: Sparkles,
      title: 'Generative UI',
      detail: 'Adaptive Luxury UX',
      iconStyle:
        'bg-violet-600/15 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300',
    },
  ];

  return (
    <div className="relative grid h-[214px] items-center gap-4 overflow-hidden rounded-[24px] border border-slate-900/[0.08] bg-gradient-to-br from-[#f4f7ff] via-white to-[#fdf9ee] p-4 dark:border-white/10 dark:from-[#091128] dark:via-[#0f1632] dark:to-[#16132b] sm:grid-cols-[164px_1fr]">
      {/* Bespoke 3D Faceted Sapphire Sphere & Gold Orbital Render */}
      <div className="relative mx-auto h-[164px] w-[164px] overflow-hidden rounded-[20px] border border-slate-900/[0.08] bg-[#f4f7ff] shadow-[0_14px_34px_rgba(212,175,55,0.16)] dark:border-white/15">
        <img
          src="/showcase/ai-3d.jpg"
          alt="Agentic AI And Generative UI 3D Sapphire Crystal Sphere With Gold Rings"
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-2 left-2 rounded-full border border-white/70 bg-white/85 px-2 py-0.5 font-mono text-[0.62rem] font-extrabold text-brand-navy shadow-sm backdrop-blur-md">
          AI + MCP
        </span>
      </div>

      {/* Icon-Rich Pipeline Stages */}
      <div className="flex flex-col gap-2.5">
        {stages.map((stage) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.title}
              className="flex items-center gap-2.5 rounded-2xl border border-slate-900/[0.07] bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(15,23,42,0.04)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.05] dark:shadow-none"
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${stage.iconStyle}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <strong className="block text-[0.76rem] font-extrabold text-brand-navy dark:text-white">
                  {stage.title}
                </strong>
                <span className="block text-[0.67rem] font-semibold text-slate-500 dark:text-slate-400">
                  {stage.detail}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HeroConsole() {
  const [activeMode, setActiveMode] = useState<ShowcaseMode>('clervyn');
  const [paused, setPaused] = useState(false);
  const localTime = useSriLankaTime();

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveMode((prev) => {
        const idx = MODES.findIndex((m) => m.id === prev);
        return MODES[(idx + 1) % MODES.length].id;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = MODES.find((m) => m.id === activeMode) ?? MODES[0];

  return (
    <div
      className="relative mx-auto flex w-full max-w-[520px] flex-col gap-3.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Soft Luxury Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle_at_22%_20%,rgba(37,99,235,0.18),transparent_56%),radial-gradient(circle_at_82%_78%,rgba(212,175,55,0.20),transparent_56%)] blur-3xl dark:bg-[radial-gradient(circle_at_22%_20%,rgba(37,99,235,0.30),transparent_56%),radial-gradient(circle_at_82%_78%,rgba(212,175,55,0.24),transparent_56%)]"
      />

      {/* Light-Adaptive Flagship Showcase Card (Pearlescent Porcelain in Light Mode, Obsidian Glass in Dark Mode) */}
      <div className="border-beam-frame rounded-[32px] p-[1px] shadow-[0_32px_90px_rgba(30,58,138,0.12)] dark:shadow-[0_44px_120px_rgba(0,0,0,0.75)]">
        <SpotlightCard
          variant="glass"
          maxTilt={3.5}
          spotlightColor="rgba(37, 99, 235, 0.12)"
          className="rounded-[31px] border-slate-900/10 bg-white/90 p-5 dark:border-white/15 dark:bg-[#081024]/90 sm:p-6"
        >
          {/* Executive Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Monogram size="sm" className="h-11 w-11 rounded-[15px]" />
              <div>
                <span className="block text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-brand-gold-2">
                  Featured Showcase
                </span>
                <span className="block text-[0.72rem] font-semibold text-slate-500 dark:text-slate-400">
                  Sri Lanka{localTime ? ` · ${localTime}` : ''}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1 text-[0.68rem] font-extrabold text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>
          </div>

          {/* Icon-Enhanced Mode Switcher */}
          <div
            role="tablist"
            aria-label="Featured Work Showcase"
            className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-900/[0.07] bg-slate-100/90 p-1 dark:border-white/10 dark:bg-white/[0.05]"
          >
            {MODES.map((mode) => {
              const selected = activeMode === mode.id;
              const TabIcon = mode.icon;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-[0.74rem] font-extrabold tracking-[0.02em] transition-colors ${
                    selected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-brand-navy dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hero-stage-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-brand-gold/40 bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#5b21b6] shadow-[0_8px_22px_rgba(37,99,235,0.34)]"
                    />
                  )}
                  <TabIcon className="h-3.5 w-3.5" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Visual Showcase Stage */}
          <div className="mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {current.id === 'clervyn' && <ClervynStageVisual />}
                {current.id === 'lexora' && <LexoraStageVisual />}
                {current.id === 'ai' && <AiStageVisual />}

                {/* Clean Editorial Caption & Gold Quick-Launch Action */}
                <div className="mt-4 flex items-end justify-between gap-4 px-1">
                  <div className="min-w-0">
                    <span className="block text-[0.67rem] font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-brand-gold-2">
                      {current.eyebrow}
                    </span>
                    <h2 className="mt-1 truncate text-[1.12rem] font-black tracking-[-0.03em] text-brand-navy dark:text-white">
                      {current.title}
                    </h2>
                    <p className="mt-0.5 truncate text-[0.74rem] font-semibold text-slate-500 dark:text-slate-400">
                      {current.subtitle}
                    </p>
                  </div>

                  <a
                    href={current.href}
                    target={current.external ? '_blank' : undefined}
                    rel={current.external ? 'noopener noreferrer' : undefined}
                    aria-label={current.cta}
                    title={current.cta}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-brand-gold/40 bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>

      {/* Twin Architectural Split Bento Row Underneath */}
      <div className="grid grid-cols-2 gap-3.5">
        <SpotlightCard
          maxTilt={3.5}
          spotlightColor="rgba(212, 175, 55, 0.16)"
          className="rounded-[24px] p-4"
        >
          <div className="flex items-center gap-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-brand-gold-2">
            <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
            Core Stack
          </div>
          <div className="mt-3 flex items-center justify-between">
            {[
              { icon: 'devicon-nextjs-plain text-brand-navy dark:text-white', label: 'Next.js' },
              { icon: 'devicon-typescript-plain colored', label: 'TypeScript' },
              { icon: 'devicon-dotnetcore-plain colored', label: '.NET 8' },
              { icon: 'devicon-kotlin-plain colored', label: 'Kotlin' },
            ].map((t) => (
              <span
                key={t.label}
                title={t.label}
                className="grid h-9 w-9 place-items-center rounded-xl border border-slate-900/[0.08] bg-slate-50/90 text-[1.15rem] dark:border-white/10 dark:bg-white/[0.05]"
              >
                <i className={t.icon} />
              </span>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard
          maxTilt={3.5}
          spotlightColor="rgba(37, 99, 235, 0.16)"
          className="rounded-[24px] p-4"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-blue-300">
              <Cpu className="h-3.5 w-3.5 text-brand-gold" />
              Velocity
            </span>
            <span className="text-[0.68rem] font-extrabold text-brand-navy dark:text-white">
              5+ Products
            </span>
          </div>

          <svg
            viewBox="0 0 180 42"
            fill="none"
            className="mt-2.5 h-9 w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="sparkStroke"
                x1="0"
                y1="0"
                x2="180"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="55%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
              <linearGradient
                id="sparkFill"
                x1="0"
                y1="0"
                x2="0"
                y2="42"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 34 C24 32, 34 22, 54 24 C74 26, 86 14, 108 16 C130 18, 146 8, 178 4 L178 40 L2 40 Z"
              fill="url(#sparkFill)"
            />
            <path
              d="M2 34 C24 32, 34 22, 54 24 C74 26, 86 14, 108 16 C130 18, 146 8, 178 4"
              stroke="url(#sparkStroke)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="178" cy="4" r="3.5" fill="#D4AF37" />
          </svg>
        </SpotlightCard>
      </div>
    </div>
  );
}
