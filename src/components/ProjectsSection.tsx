import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Eye,
  HardDrive,
  Shield,
  Smartphone,
  Sparkles,
  Store,
  Thermometer,
  Wrench,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const PROJECT_ICONS: Record<ProjectItem['iconName'], React.ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  store: Store,
  toolbox: Wrench,
  smartphone: Smartphone,
  sparkles: Sparkles,
};

function ProjectPreviewBanner({
  project,
  tall = false,
}: {
  project: ProjectItem;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border border-slate-900/[0.08] p-4 dark:border-white/[0.09] ${
        tall ? 'h-full min-h-[220px] p-5' : 'mb-6 h-36'
      }`}
      style={{
        background: `linear-gradient(135deg, ${project.accentFrom}18, ${project.accentTo}26)`,
      }}
    >
      {/* Soft radial ambient glow inside preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl"
        style={{ background: `${project.accentTo}42` }}
      />

      {project.id === 'clervyn' && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-4">
          {/* Top Windows 11 Fluent bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 font-mono text-[0.68rem] font-extrabold text-slate-800 shadow-sm dark:bg-slate-950/80 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              CLERVYN · v1.0.0 · .NET 8 WPF
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[0.65rem] font-bold text-sky-300">
              <Shield className="h-3 w-3 text-emerald-400" />
              100% Offline · Zero Telemetry
            </span>
          </div>

          {/* Center radial sunburst + live hardware telemetry */}
          <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
            {/* Radial Storage Sunburst visual */}
            <div className="relative mx-auto grid h-28 w-28 shrink-0 place-items-center">
              <div
                className="absolute inset-0 rounded-full opacity-90"
                style={{
                  background:
                    'conic-gradient(#0078D4 0deg 145deg, #4CC2FF 145deg 225deg, #8B5CF6 225deg 290deg, #10B981 290deg 335deg, rgba(148,163,184,0.25) 335deg 360deg)',
                  maskImage: 'radial-gradient(circle, transparent 54%, black 55%)',
                  WebkitMaskImage: 'radial-gradient(circle, transparent 54%, black 55%)',
                }}
              />
              <div
                className="absolute inset-3.5 rounded-full opacity-80"
                style={{
                  background:
                    'conic-gradient(#38BDF8 0deg 190deg, #D4AF37 190deg 280deg, rgba(148,163,184,0.2) 280deg 360deg)',
                  maskImage: 'radial-gradient(circle, transparent 62%, black 63%)',
                  WebkitMaskImage: 'radial-gradient(circle, transparent 62%, black 63%)',
                }}
              />
              <div className="text-center">
                <strong className="block text-sm font-black text-brand-navy dark:text-white">
                  14
                </strong>
                <span className="block text-[0.58rem] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Modules
                </span>
              </div>
            </div>

            {/* Hardware & Safety Mini Telemetry Grid */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Thermometer, label: 'CPU & NVMe', val: 'Live °C + S.M.A.R.T.' },
                { icon: HardDrive, label: 'Safe Sweep', val: '55+ Verified Caches' },
                { icon: Shield, label: 'Shredder', val: 'DoD 5220.22-M · SHA-256' },
                { icon: Cpu, label: 'Pro Tools', val: 'DISM · VHDX · RAM Boost' },
              ].map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/50 bg-white/80 p-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/70"
                  >
                    <div className="flex items-center gap-1.5 text-[0.65rem] font-extrabold text-sky-700 dark:text-sky-300">
                      <StatIcon className="h-3 w-3 shrink-0" />
                      {stat.label}
                    </div>
                    <span className="mt-1 block text-[0.68rem] font-bold text-brand-navy dark:text-slate-100">
                      {stat.val}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {project.id === 'lexora-store' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-slate-700 shadow-sm dark:bg-slate-950/75 dark:text-slate-200">
              lexoratech.store
            </span>
            <span className="text-[0.65rem] font-extrabold uppercase tracking-wider text-brand-blue dark:text-blue-300">
              Commerce
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Desk Setup', 'Tech Gear', 'Essentials'].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-white/50 bg-white/75 p-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/65"
              >
                <div className="h-2 w-8 rounded-full bg-gradient-to-r from-brand-blue-2 to-brand-gold" />
                <span className="mt-2 block text-[0.68rem] font-bold text-brand-navy dark:text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.id === 'lexora-apps' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-slate-700 shadow-sm dark:bg-slate-950/75 dark:text-slate-200">
              apps.lexoratech.com
            </span>
            <span className="text-[0.65rem] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              34+ Tools
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['Image', 'Video', 'Audio', 'Dev'].map((tool) => (
              <div
                key={tool}
                className="flex flex-col items-center justify-center rounded-xl border border-white/50 bg-white/75 py-2.5 text-center backdrop-blur-md dark:border-white/10 dark:bg-slate-950/65"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-brand-gold" />
                <span className="mt-1.5 text-[0.67rem] font-bold text-brand-navy dark:text-white">
                  {tool}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.id === 'luxenova' && (
        <div className="relative z-10 flex h-full items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-slate-700 shadow-sm dark:bg-slate-950/75 dark:text-slate-200">
              Kotlin · SQLite
            </span>
            <p className="text-xs font-extrabold text-brand-navy dark:text-white">
              Native Android Architecture
            </p>
            <p className="text-[0.68rem] font-medium text-slate-600 dark:text-slate-300">
              Local-first · Clean UI Flows
            </p>
          </div>
          <div className="flex h-24 w-16 shrink-0 flex-col justify-between rounded-2xl border-2 border-slate-900/15 bg-white/85 p-2 shadow-md dark:border-white/20 dark:bg-slate-950/80">
            <div className="mx-auto h-1 w-6 rounded-full bg-slate-300 dark:bg-white/20" />
            <div className="space-y-1">
              <div className="h-2 w-full rounded bg-brand-blue-2/40" />
              <div className="h-2 w-3/4 rounded bg-brand-gold/50" />
            </div>
            <div className="h-3 w-full rounded-md bg-gradient-to-r from-brand-blue to-brand-purple" />
          </div>
        </div>
      )}

      {project.id === 'nimithi' && (
        <div className="relative z-10 flex h-full items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-amber-800 shadow-sm dark:bg-slate-950/75 dark:text-brand-gold-2">
              සිංහල + English AI
            </span>
            <p className="text-xs font-extrabold text-brand-navy dark:text-white">
              Luxury AstroVedic Intelligence
            </p>
            <p className="text-[0.68rem] font-medium text-slate-600 dark:text-slate-300">
              Next.js · TypeScript · Generative UX
            </p>
          </div>
          <div className="relative grid h-20 w-20 shrink-0 place-items-center">
            <span className="absolute inset-0 rounded-full border border-dashed border-brand-gold/60 animate-orbit" />
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950 shadow-gold">
              <Sparkles className="h-5 w-5" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

const PROJECT_FILTERS = ['All', 'Desktop', 'Web', 'Mobile', 'AI'] as const;
type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const flagship = filtered.find((p) => p.featured);
  const gridProjects = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Flagship Native Systems, Web Platforms, And AI Products"
          description="Shipped desktop suites, browser workspaces, e-commerce storefronts, native Android engineering, and AI-driven interfaces."
        />

        {/* Platform Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-slate-900/10 bg-white/75 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              const count =
                filter === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors sm:text-[0.8rem] ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-brand-navy dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple shadow-royal"
                    />
                  )}
                  <span>{filter}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[0.65rem] ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Full-Width Showcase Card (CLERVYN) */}
        {flagship && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="mb-6"
          >
            <div className="border-beam-frame rounded-[30px]">
              <SpotlightCard
                maxTilt={2.5}
                spotlightColor="rgba(76, 194, 255, 0.18)"
                className="rounded-[30px] p-6 sm:p-8"
              >
                <div className="grid items-center gap-7 lg:grid-cols-[1.08fr_0.92fr]">
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-gold-2 to-brand-gold px-3.5 py-1 text-[0.7rem] font-extrabold text-slate-950 shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                        Flagship · {flagship.status}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {flagship.role}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      <div
                        className="grid h-13 w-13 h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${flagship.accentFrom}, ${flagship.accentTo})`,
                        }}
                      >
                        <Cpu className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black tracking-[-0.04em] text-brand-navy dark:text-white sm:text-[1.9rem]">
                          {flagship.title}
                        </h3>
                        <span className="text-xs font-bold text-sky-700 dark:text-sky-300">
                          {flagship.metric}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-[0.95rem] leading-[1.78] text-slate-600 dark:text-slate-300">
                      {flagship.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {flagship.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-sky-600/20 bg-sky-500/[0.08] px-3 py-1 text-[0.74rem] font-bold text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setSelected(flagship)}
                        className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0078D4] via-brand-blue-2 to-brand-purple px-5 py-2.5 text-xs font-extrabold text-white shadow-royal transition-transform hover:-translate-y-0.5"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect Architecture
                      </button>

                      <a
                        href={flagship.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue transition-all hover:gap-2.5 hover:text-brand-purple dark:text-brand-gold-2 dark:hover:text-white"
                      >
                        {flagship.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <ProjectPreviewBanner project={flagship} tall />
                </div>
              </SpotlightCard>
            </div>
          </motion.article>
        )}

        {/* 2x2 Grid for Lexora Store, Lexora Apps, Luxenova, Nimithi */}
        <div className="grid gap-6 md:grid-cols-2">
          {gridProjects.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.iconName];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  maxTilt={3.5}
                  spotlightColor={
                    project.statusTone === 'initiative'
                      ? 'rgba(212, 175, 55, 0.16)'
                      : 'rgba(37, 99, 235, 0.14)'
                  }
                  className="flex h-full flex-col p-6 sm:p-7"
                >
                  <ProjectPreviewBanner project={project} />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-[1.42rem] font-black tracking-[-0.04em] text-brand-navy dark:text-white">
                          {project.title}
                        </h3>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {project.metric}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-extrabold ${
                        project.statusTone === 'live'
                          ? 'bg-gradient-to-r from-brand-gold-2 to-brand-gold text-slate-950 shadow-sm'
                          : 'border border-brand-blue/20 bg-blue-600/10 text-brand-blue dark:border-brand-gold/30 dark:bg-brand-gold/15 dark:text-brand-gold-2'
                      }`}
                    >
                      {project.statusTone === 'live' && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                      )}
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-[0.94rem] leading-[1.75] text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-blue-600/15 bg-blue-600/[0.06] px-3 py-1 text-[0.74rem] font-bold text-brand-blue dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                    <a
                      href={project.href}
                      target={project.external ? '_blank' : undefined}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-blue transition-all duration-200 hover:gap-3 hover:text-brand-purple dark:text-brand-gold-2 dark:hover:text-white"
                    >
                      {project.ctaLabel}
                      {project.external ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-100/85 px-3.5 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-blue/30 hover:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-brand-gold/40 dark:hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Details
                    </button>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case-Study Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} details`}
              className="custom-scrollbar max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[30px] border border-slate-900/15 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#081023] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-brand-gold-2">
                    {selected.role}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-black tracking-[-0.04em] text-brand-navy dark:text-white">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-slate-100 text-brand-navy transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectPreviewBanner project={selected} tall={selected.id === 'clervyn'} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selected.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Architecture &amp; Highlights
                </span>
                {selected.highlights.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-navy dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Status:{' '}
                  <strong className="text-brand-navy dark:text-white">{selected.status}</strong>
                </span>
                <a
                  href={selected.href}
                  target={selected.external ? '_blank' : undefined}
                  rel={selected.external ? 'noopener noreferrer' : undefined}
                  onClick={() => {
                    if (!selected.external) setSelected(null);
                  }}
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-6 py-2.5 text-sm font-extrabold text-white shadow-royal"
                >
                  {selected.ctaLabel}
                  {selected.external ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
