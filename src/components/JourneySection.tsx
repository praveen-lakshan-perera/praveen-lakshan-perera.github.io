import { motion } from 'framer-motion';
import { JOURNEY_ITEMS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function JourneySection() {
  return (
    <section id="journey" className="py-20 sm:py-24">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionHeader
          eyebrow="Journey"
          title="Education, Product Building, And Long-Term Growth Direction"
          align="center"
        />

        <div className="relative mx-auto max-w-[880px]">
          {/* Vertical gradient spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-gradient-to-b from-brand-blue-2 via-brand-gold to-brand-purple opacity-50"
          />

          <div className="space-y-5">
            {JOURNEY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative grid grid-cols-[40px_1fr] gap-4 sm:gap-6"
              >
                <div className="relative z-10 flex justify-center pt-6">
                  <span className="h-5 w-5 rounded-full border-4 border-[#f7f8fc] bg-brand-gold shadow-[0_0_0_5px_rgba(212,175,55,0.22)] dark:border-[#050d20]" />
                </div>

                <SpotlightCard maxTilt={3} className="rounded-[26px] p-6 sm:p-7">
                  <span className="text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-brand-blue dark:text-brand-gold-2">
                    {item.period}
                  </span>
                  <h3 className="mt-2 text-[1.2rem] font-extrabold tracking-[-0.02em] text-brand-navy dark:text-white sm:text-[1.28rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.75] text-slate-600 dark:text-slate-300">
                    {item.description}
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
