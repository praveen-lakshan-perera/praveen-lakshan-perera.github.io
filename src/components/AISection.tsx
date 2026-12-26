import { motion } from 'framer-motion';
import { AI_PILLARS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function AISection() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.07] bg-gradient-to-br from-[#030816] via-[#091228] to-[#0b1530] py-24 text-white sm:py-28">
      {/* Smooth luxury silk lighting — no grid squares */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-12 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22),transparent_68%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-12">
          <div>
            <SectionHeader
              eyebrow="AI & Product Engineering"
              title="Building Intelligent Product Experiences"
              description="Exploring how modern software becomes genuinely helpful through agentic workflows, context-aware assistants, conversational commerce, and adaptive generative UI."
              tone="dark"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {AI_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  variant="dark"
                  maxTilt={4.5}
                  spotlightColor="rgba(212, 175, 55, 0.22)"
                  className="h-full rounded-[24px] p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-brand-gold/30 bg-brand-gold/15 text-xs font-black text-brand-gold-2">
                    {pillar.badge}
                  </span>
                  <h3 className="mt-4 text-[1.12rem] font-extrabold tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
