import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Command, Send, Sparkles } from 'lucide-react';
import { HERO_META, PROFILE } from '../data/portfolio';
import { HeroConsole } from './HeroConsole';
import { Magnetic } from './Magnetic';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  onOpenCommand: () => void;
}

export function Hero({ onOpenCommand }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      {/* Subtle architectural zenith spotlight beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[min(92vw,960px)] -translate-x-1/2 rounded-b-full bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),rgba(212,175,55,0.08)_45%,transparent_75%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.22),rgba(212,175,55,0.10)_45%,transparent_75%)]"
      />
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-blue/15 bg-white/85 px-4 py-2 text-[0.76rem] font-extrabold text-brand-blue shadow-[0_12px_32px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-brand-gold/25 dark:bg-white/[0.05] dark:text-brand-gold-2">
              <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
              <span>{PROFILE.kicker}</span>
            </div>

            <h1 className="mt-6 text-[clamp(2.65rem,5.4vw,4.55rem)] font-black leading-[1.01] tracking-[-0.055em] text-brand-navy dark:text-white">
              {PROFILE.name}
              <span className="text-gradient-luxury animate-shimmer mt-2 block font-serif text-[clamp(2.4rem,4.9vw,4.15rem)] font-bold italic leading-[1.05] tracking-[-0.03em]">
                {PROFILE.headlineDisplay}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-[1.82] text-slate-600 dark:text-slate-300 sm:text-[1.04rem] lg:mx-0">
              {PROFILE.heroCopy}
            </p>

            {/* Primary Magnetic CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="btn-sheen inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-7 text-[0.9rem] font-extrabold text-white shadow-royal transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(37,99,235,0.38)] sm:w-auto"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#contact"
                  className="btn-sheen inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-gold-2 to-brand-gold px-7 text-[0.9rem] font-extrabold text-slate-950 shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(212,175,55,0.4)] sm:w-auto"
                >
                  Contact Me
                  <Send className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-6 text-[0.9rem] font-extrabold text-brand-navy backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-lg dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:border-brand-gold/40 sm:w-auto"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>

            {/* Subtle Power-User Command Hint */}
            <div className="mt-5 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-gold-2"
              >
                <span>Quick navigate with</span>
                <kbd className="inline-flex items-center gap-1 rounded-md border border-slate-900/10 bg-white/80 px-2 py-0.5 font-mono text-[0.68rem] font-bold text-brand-navy shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-white">
                  <Command className="h-3 w-3" />K
                </kbd>
              </button>
            </div>

            {/* Balanced 3-Column Hero Meta Bento Cards */}
            <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-3 lg:mx-0">
              {HERO_META.map((item) => (
                <SpotlightCard
                  key={item.title}
                  maxTilt={4}
                  className="rounded-[22px] p-4.5 p-5 text-left"
                >
                  <div className="mb-3 h-[3px] w-7 rounded-full bg-gradient-to-r from-brand-blue-2 to-brand-gold" />
                  <strong className="block text-[1rem] font-black tracking-[-0.02em] text-brand-navy dark:text-white">
                    {item.title}
                  </strong>
                  <span className="mt-1 block text-[0.78rem] font-medium leading-snug text-slate-500 dark:text-slate-400">
                    {item.subtitle}
                  </span>
                </SpotlightCard>
              ))}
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
      </div>
    </section>
  );
}
