import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Command,
  GraduationCap,
  Send,
  Sparkles,
} from 'lucide-react';
import { HERO_META, PROFILE } from '../data/portfolio';
import { HeroConsole } from './HeroConsole';
import { Magnetic } from './Magnetic';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  onOpenCommand: () => void;
}

const META_ICONS = [GraduationCap, Building2, Sparkles];

export function Hero({ onOpenCommand }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      {/* Subtle architectural zenith spotlight beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[440px] w-[min(94vw,1020px)] -translate-x-1/2 rounded-b-full bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),rgba(212,175,55,0.09)_46%,transparent_76%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.24),rgba(212,175,55,0.11)_46%,transparent_76%)]"
      />

      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            {/* Refined Kicker Pill with Live Pulse */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-blue/15 bg-white/90 px-4 py-2 text-[0.75rem] font-extrabold text-brand-blue shadow-[0_14px_36px_rgba(15,23,42,0.08)] ring-1 ring-inset ring-white/80 backdrop-blur-xl dark:border-brand-gold/30 dark:bg-white/[0.06] dark:text-brand-gold-2 dark:ring-white/10">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gold" />
              </span>
              <span>{PROFILE.kicker}</span>
            </div>

            {/* Crisp Unclipped Editorial Typography */}
            <h1 className="mt-7 text-[clamp(2.45rem,4.4vw,3.95rem)] font-black leading-[1.03] tracking-[-0.05em] text-brand-navy dark:text-white">
              {PROFILE.fullName}
              <span className="text-gradient-luxury animate-shimmer mt-2 block px-1 pb-2 font-serif text-[clamp(2.3rem,4.35vw,3.8rem)] font-bold italic leading-[1.12] tracking-[-0.025em]">
                {PROFILE.headlineDisplay}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.82] text-slate-600 dark:text-slate-300 sm:text-[1.04rem] lg:mx-0">
              {PROFILE.heroCopy}
            </p>

            {/* Primary Magnetic CTAs with Specular Highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="btn-sheen group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#172e73] via-[#2563eb] to-[#6d28d9] px-7 text-[0.9rem] font-extrabold text-white shadow-[0_20px_50px_rgba(37,99,235,0.32),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_60px_rgba(37,99,235,0.42)] sm:w-auto"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#contact"
                  className="btn-sheen group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f6dd84] via-[#d4af37] to-[#c49b24] px-7 text-[0.9rem] font-extrabold text-slate-950 shadow-[0_20px_48px_rgba(212,175,55,0.32),inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_58px_rgba(212,175,55,0.44)] sm:w-auto"
                >
                  Contact Me
                  <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/85 px-6 text-[0.9rem] font-extrabold text-brand-navy shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:bg-white hover:shadow-lg dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-brand-gold/45 dark:hover:bg-white/[0.1] sm:w-auto"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            {/* Subtle Power-User Command Bar Hint */}
            <div className="mt-5 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-xs font-semibold text-slate-500 transition-colors hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-gold-2"
              >
                <span>Quick Navigate With</span>
                <kbd className="inline-flex items-center gap-1 rounded-lg border border-slate-900/10 bg-white/90 px-2.5 py-0.5 font-mono text-[0.68rem] font-extrabold text-brand-navy shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-white">
                  <Command className="h-3 w-3 text-brand-gold" />K
                </kbd>
              </button>
            </div>

            {/* Upgraded 3-Card Precision Glass Bento Row with Icon Badges */}
            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-3 lg:mx-0">
              {HERO_META.map((item, idx) => {
                const Icon = META_ICONS[idx] ?? Sparkles;
                const isGold = idx === 1;

                return (
                  <SpotlightCard
                    key={item.title}
                    maxTilt={4}
                    spotlightColor={
                      isGold ? 'rgba(212, 175, 55, 0.16)' : 'rgba(37, 99, 235, 0.14)'
                    }
                    className="rounded-[22px] p-4 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`grid h-9 w-9 place-items-center rounded-xl ${
                          isGold
                            ? 'bg-gradient-to-br from-brand-gold-2/25 to-brand-gold/20 text-amber-700 dark:text-brand-gold-2'
                            : 'bg-gradient-to-br from-blue-600/15 to-indigo-600/15 text-brand-blue dark:text-blue-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-brand-blue-2 to-brand-gold opacity-80" />
                    </div>
                    <strong className="mt-3.5 block text-[0.98rem] font-black tracking-[-0.02em] text-brand-navy dark:text-white">
                      {item.title}
                    </strong>
                    <span className="mt-1 block text-[0.76rem] font-semibold leading-snug text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </span>
                  </SpotlightCard>
                );
              })}
            </div>
          </motion.div>

          {/* Right Interactive Studio Console Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroConsole />
          </motion.div>
        </div>

        {/* Minimal Editorial Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-12 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/75 px-4 py-1.5 text-[0.72rem] font-extrabold tracking-[0.08em] text-slate-500 backdrop-blur-xl transition-all hover:border-brand-blue/30 hover:text-brand-navy dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-brand-gold/40 dark:hover:text-brand-gold-2"
          >
            <span>Scroll To Explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-brand-gold" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
