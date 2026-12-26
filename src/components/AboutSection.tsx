import { motion } from 'framer-motion';
import { PROFILE_DETAILS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Premium Digital Products With Purpose And Precision"
          description="Praveen Lakshan Perera (J. A. P. L. Perera) — Final-year Software Engineering undergraduate, Co-Founder of LexoraTech, and creator at LuckyLabs in Sri Lanka."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <SpotlightCard maxTilt={3.5} className="h-full p-7 sm:p-10">
              <h3 className="text-2xl font-black leading-[1.12] tracking-[-0.04em] text-brand-navy dark:text-white sm:text-[1.9rem]">
                Product Engineer With A Luxury-Grade Design Mindset
              </h3>
              <div className="mt-5 space-y-4 text-[0.98rem] leading-[1.8] text-slate-600 dark:text-slate-300">
                <p>
                  I&rsquo;m <strong className="font-bold text-brand-navy dark:text-white">Praveen Lakshan Perera</strong>. My work sits at the intersection of software engineering, product strategy, native desktop/mobile systems, refined interface design, and AI-powered experiences.
                </p>
                <p>
                  I build software that unites scalable architecture, thoughtful UI/UX, measurable business value, and everyday usability — spanning full-stack web platforms, native Windows applications like <strong className="font-semibold text-brand-navy dark:text-slate-100">CLERVYN</strong> (.NET 8 WPF), Android apps in Kotlin, e-commerce stores, and browser-based creator suites.
                </p>
                <p>
                  Through <strong className="font-semibold text-brand-navy dark:text-slate-100">LexoraTech</strong> and <strong className="font-semibold text-brand-navy dark:text-slate-100">LuckyLabs</strong>, my goal is to ship software that feels technically rock-solid, visually timeless, and engineered to scale.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <SpotlightCard maxTilt={3.5} className="h-full p-6 sm:p-8">
              <div className="divide-y divide-slate-900/10 dark:divide-white/10">
                {PROFILE_DETAILS.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1.5 py-4 first:pt-1 last:pb-1 sm:grid-cols-[0.65fr_1.35fr] sm:items-baseline sm:gap-4"
                  >
                    <span className="text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                      {row.label}
                    </span>
                    <strong className="text-[0.94rem] font-bold leading-snug text-brand-navy dark:text-white">
                      {row.value}
                    </strong>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
