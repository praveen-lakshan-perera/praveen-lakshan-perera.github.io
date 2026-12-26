import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { Monogram } from './Monogram';
import { SpotlightCard } from './SpotlightCard';

type ConsoleTab = 'overview' | 'stack' | 'focus';

const TABS: { id: ConsoleTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'stack', label: 'Core Stack' },
  { id: 'focus', label: 'Shipped' },
];

const CORE_CAPABILITIES = [
  { label: 'Full-Stack Web', value: 94, detail: 'Next.js · React · TS' },
  { label: 'Product UI/UX', value: 92, detail: 'Design Systems · Motion' },
  { label: 'Mobile Systems', value: 86, detail: 'Kotlin · Android · SQLite' },
  { label: 'Agentic AI & MCP', value: 88, detail: 'Gen UI · Workflows' },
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

export function HeroConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('overview');
  const localTime = useSriLankaTime();

  return (
    <div className="relative mx-auto flex w-full max-w-[470px] flex-col gap-3.5">
      {/* Soft organic ambient glow behind studio card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(37,99,235,0.28),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(212,175,55,0.22),transparent_55%)] blur-3xl dark:opacity-100"
      />

      {/* Primary Interactive Studio Console with Animated Border Beam */}
      <div className="border-beam-frame rounded-[30px]">
        <SpotlightCard
          variant="dark"
          maxTilt={4}
          spotlightColor="rgba(212, 175, 55, 0.18)"
          className="rounded-[30px] border-white/[0.12] bg-gradient-to-br from-[#060c1f]/95 via-[#0a1329]/95 to-[#0d1630]/95 p-6 shadow-[0_36px_110px_rgba(2,6,23,0.45)] sm:p-7"
        >
          {/* Sleek Studio Top Chrome */}
          <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-gold/80" />
              <span className="ml-2 font-mono text-[0.7rem] font-semibold tracking-wider text-slate-400">
                PL.studio
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[0.7rem] font-bold text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>
          </div>

          {/* Identity + Live Time Row */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Monogram size="sm" className="h-14 w-14 rounded-[18px]" />
              <div>
                <h2 className="text-[1.15rem] font-black leading-tight tracking-[-0.03em] text-white">
                  Software &amp; Product Engineer
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-slate-400">
                  Co-Founder · LexoraTech{localTime ? ` · ${localTime}` : ''}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Developer studio console views"
            className="mt-5 grid grid-cols-3 gap-1 rounded-2xl border border-white/[0.09] bg-white/[0.04] p-1"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 rounded-xl py-2 text-[0.74rem] font-bold transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="console-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-white/15 bg-gradient-to-r from-brand-blue-2/85 via-indigo-600/85 to-brand-purple/80 shadow-[0_6px_18px_rgba(37,99,235,0.38)]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content (clean height, zero overlapping elements) */}
          <div className="mt-5 min-h-[250px]">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[0.9rem] leading-[1.7] text-slate-300">
                    Building scalable full-stack web platforms, native Android apps, agentic AI workflows, and luxury-grade interfaces engineered for real-world impact.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Full-Stack', 'Mobile Apps', 'AI Systems', 'Premium UI/UX'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[0.72rem] font-bold text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 4 Core Tech Tiles — fully visible */}
                  <div className="mt-5 grid grid-cols-4 gap-2.5">
                    {[
                      { icon: 'devicon-nextjs-plain text-white', label: 'Next.js' },
                      { icon: 'devicon-react-original text-[#61dafb]', label: 'React' },
                      { icon: 'devicon-typescript-plain text-[#3178c6]', label: 'TypeScript' },
                      { icon: 'devicon-kotlin-plain text-[#a97bff]', label: 'Kotlin' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-white/[0.09] bg-white/[0.05] py-3 transition-all hover:-translate-y-0.5 hover:border-brand-gold/40 hover:bg-white/[0.09]"
                      >
                        <i className={`${item.icon} text-[1.35rem]`} />
                        <span className="text-[0.65rem] font-semibold text-slate-400">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 3 Clean Metrics — fully visible */}
                  <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                    {[
                      { k: '34+ Tools', v: 'Lexora Apps' },
                      { k: 'Kotlin', v: 'Native Mobile' },
                      { k: 'AI + MCP', v: 'Next-Gen UX' },
                    ].map((metric) => (
                      <div
                        key={metric.k}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-2.5"
                      >
                        <strong className="block text-[0.84rem] font-extrabold text-white">
                          {metric.k}
                        </strong>
                        <span className="text-[0.67rem] font-semibold text-slate-400">
                          {metric.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'stack' && (
                <motion.div
                  key="stack"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-brand-gold-2">
                      Engineering Depth
                    </span>
                    <span className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-slate-400">
                      <Cpu className="h-3.5 w-3.5 text-blue-400" /> Production-ready
                    </span>
                  </div>

                  {CORE_CAPABILITIES.map((cap, idx) => (
                    <div
                      key={cap.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <strong className="font-bold text-white">{cap.label}</strong>
                        <span className="font-medium text-slate-400">{cap.detail}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${cap.value}%` }}
                          transition={{ duration: 0.55, delay: idx * 0.07, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-brand-blue-2 via-brand-purple to-brand-gold"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'focus' && (
                <motion.div
                  key="focus"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-brand-gold-2">
                      Active Initiatives
                    </span>
                    <span className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-brand-gold" /> {PROJECTS.length} Products
                    </span>
                  </div>

                  {PROJECTS.slice(0, 4).map((project) => (
                    <a
                      key={project.id}
                      href={project.href}
                      target={project.external ? '_blank' : undefined}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 transition-colors hover:border-brand-gold/40 hover:bg-white/[0.08]"
                    >
                      <div className="min-w-0">
                        <strong className="block truncate text-[0.84rem] font-extrabold text-white">
                          {project.title}
                        </strong>
                        <span className="block truncate text-[0.7rem] text-slate-400">
                          {project.metric}
                        </span>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-gold/15 px-2.5 py-1 text-[0.66rem] font-bold text-brand-gold-2">
                        {project.status}
                        {project.external && <ExternalLink className="h-3 w-3" />}
                      </span>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>

      {/* Docked Bento Direction Bar — clean alignment, zero overlap */}
      <SpotlightCard
        tilt={false}
        className="rounded-[24px] p-4 sm:px-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-brand-blue dark:text-brand-gold-2">
              <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
              Product Direction
            </div>
            <strong className="mt-1 block text-sm font-extrabold text-brand-navy dark:text-white">
              Scalable Systems + Luxury-Grade UI
            </strong>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { icon: Code2, label: 'Next.js' },
              { icon: Bot, label: 'Agentic AI' },
              { icon: Smartphone, label: 'Kotlin' },
            ].map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/90 px-2.5 py-1 text-[0.72rem] font-bold text-brand-navy dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-gold" />
                  {pill.label}
                </span>
              );
            })}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
