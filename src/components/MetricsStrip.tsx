import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ENGINEERING_METRICS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function MetricsStrip() {
  return (
    <section aria-label="Engineering Highlights" className="pt-14 sm:pt-16">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ENGINEERING_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard
                maxTilt={3.5}
                spotlightColor={
                  idx % 2 === 1 ? 'rgba(212, 175, 55, 0.16)' : 'rgba(37, 99, 235, 0.14)'
                }
                className="h-full rounded-[24px] p-5 sm:p-6"
              >
                <div className="text-3xl font-black tracking-[-0.05em] text-brand-navy dark:text-white sm:text-[2.35rem]">
                  <span className="text-gradient-luxury">
                    <AnimatedNumber target={metric.value} suffix={metric.suffix} />
                  </span>
                </div>
                <strong className="mt-2 block text-sm font-extrabold text-brand-navy dark:text-slate-100">
                  {metric.label}
                </strong>
                <span className="mt-0.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                  {metric.detail}
                </span>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
