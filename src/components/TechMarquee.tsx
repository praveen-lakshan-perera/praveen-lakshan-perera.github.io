import { MARQUEE_TECH } from '../data/portfolio';

export function TechMarquee() {
  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <section
      aria-label="Core Technology Stack"
      className="marquee-group relative overflow-hidden border-y border-slate-900/10 bg-white/60 py-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55"
    >
      <div className="marquee-mask mx-auto max-w-[1440px] overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee gap-4">
          {items.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-slate-900/10 bg-white px-4 text-sm font-extrabold text-brand-navy shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-brand-blue-2/30 dark:border-white/10 dark:bg-slate-900/85 dark:text-slate-100 dark:shadow-none dark:hover:border-brand-gold/40"
            >
              <i
                className={`${tech.icon} text-[1.25rem] ${
                  tech.icon.includes('nextjs') ? 'text-brand-navy dark:text-white' : ''
                }`}
              />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
