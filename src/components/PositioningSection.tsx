import { motion } from 'framer-motion';
import { Bot, Compass, Layers, Rocket, Smartphone, Sparkles } from 'lucide-react';
import { CORE_POSITIONING, type PositioningItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const ICONS: Record<PositioningItem['iconName'], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  compass: Compass,
  smartphone: Smartphone,
  bot: Bot,
  sparkles: Sparkles,
  rocket: Rocket,
};

export function PositioningSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionHeader
          eyebrow="Core Positioning"
          title="Software Engineering, Product Thinking, AI Systems, And Premium UI/UX"
          description="A Balanced Engineering Direction Built Around Useful, Scalable, Elegant, And Intelligent Digital Products."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_POSITIONING.map((item, idx) => {
            const Icon = ICONS[item.iconName];
            const isGold = item.accent === 'gold';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  spotlightColor={
                    isGold ? 'rgba(212, 175, 55, 0.16)' : 'rgba(37, 99, 235, 0.14)'
                  }
                  className="h-full p-7"
                >
                  <div
                    className={`mb-5 grid h-14 w-14 place-items-center rounded-[19px] transition-transform duration-300 group-hover:scale-105 ${
                      isGold
                        ? 'bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950 shadow-gold'
                        : 'bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-royal'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-[1.18rem] font-extrabold tracking-[-0.03em] text-brand-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.72] text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
