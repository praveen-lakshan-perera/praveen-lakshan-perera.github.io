import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  MessageSquareCode,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { AI_PILLARS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const PILLAR_META = [
  { icon: BrainCircuit, tag: 'Reasoning · Autonomous Execution' },
  { icon: Workflow, tag: 'Protocol · Tool & Data Integration' },
  { icon: Sparkles, tag: 'Dynamic · Real-Time Adaptation' },
  { icon: MessageSquareCode, tag: 'Guided Discovery · Smart Shopping' },
];

export function AISection() {
  return (
    <section
      id="ai-engineering"
      className="relative overflow-hidden border-y border-white/[0.08] bg-gradient-to-br from-[#020614] via-[#071026] to-[#0b1633] py-24 text-white sm:py-32"
    >
      {/* Smooth silk ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.20),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,960px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* Left Editorial Column — cleanly stacked, balanced alignment */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-gold-2">
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-blue-400 to-brand-gold" />
              AI &amp; Product Engineering
            </div>

            <h2 className="text-3xl font-black leading-[1.06] tracking-[-0.045em] text-white sm:text-4xl lg:text-[2.95rem]">
              Building Intelligent
              <span className="mt-1.5 block font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-200 to-brand-gold-2">
                Product Experiences
              </span>
            </h2>

            <p className="mt-5 max-w-md text-[0.98rem] leading-[1.82] text-slate-300">
              Exploring How Modern Software Becomes Genuinely Helpful Through Agentic Workflows, Context-Aware Assistants, Conversational Commerce, And Adaptive Generative UI.
            </p>

            {/* Focus Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {['Context-Aware Systems', 'Tool-Using Agents', 'Adaptive Interfaces'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-slate-200 backdrop-blur-md"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>

            {/* Subtle Luxury CTA Link */}
            <div className="mt-8 border-t border-white/10 pt-6 w-full max-w-md">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 text-sm font-extrabold text-brand-gold-2 transition-colors hover:text-white"
              >
                <span>Discuss An AI Product Idea</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right 2x2 Architectural Bento Grid */}
          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
            {AI_PILLARS.map((pillar, idx) => {
              const meta = PILLAR_META[idx] ?? PILLAR_META[0];
              const Icon = meta.icon;

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="h-full"
                >
                  <SpotlightCard
                    variant="dark"
                    maxTilt={4}
                    spotlightColor={
                      idx % 2 === 0
                        ? 'rgba(59, 130, 246, 0.22)'
                        : 'rgba(212, 175, 55, 0.22)'
                    }
                    className="flex h-full flex-col justify-between rounded-[24px] bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-2xl border ${
                            idx % 2 === 0
                              ? 'border-blue-400/25 bg-blue-500/15 text-blue-300'
                              : 'border-brand-gold/30 bg-brand-gold/15 text-brand-gold-2'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[0.7rem] font-extrabold text-brand-gold-2">
                          {pillar.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[1.15rem] font-extrabold tracking-[-0.025em] text-white">
                        {pillar.title}
                      </h3>

                      <p className="mt-2.5 text-[0.9rem] leading-[1.72] text-slate-300">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/[0.08] pt-3.5 text-[0.72rem] font-bold tracking-[0.04em] text-slate-400">
                      {meta.tag}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
