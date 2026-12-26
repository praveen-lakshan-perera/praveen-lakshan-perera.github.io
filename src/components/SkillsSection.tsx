import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Monitor, ShieldCheck } from 'lucide-react';
import { TECH_STACK } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const MONOCHROME_DEVICONS = ['nextjs', 'express', 'github'];
const FILTERS = ['All', ...TECH_STACK.map((c) => c.title)];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const visibleCategories =
    activeFilter === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((cat) => cat.title === activeFilter);

  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Modern Tools For Building Scalable, Premium Products"
          description="A Practical Technology Ecosystem Spanning Frontend Frameworks, Backend Services, Native Mobile Apps, Databases, And Interface Craft."
          align="center"
        />

        {/* Interactive Category Filter Bar */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter Technology Stack"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-slate-900/10 bg-white/75 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors sm:text-[0.8rem] ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-brand-navy dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple shadow-royal"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`grid gap-5 ${
            activeFilter === 'All'
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : 'mx-auto max-w-2xl grid-cols-1'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              layout
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <SpotlightCard maxTilt={3.5} className="h-full rounded-[26px] p-6">
                <div className="mb-5">
                  <h3 className="text-[1.15rem] font-extrabold tracking-[-0.03em] text-brand-navy dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>

                <div
                  className={`grid gap-2.5 ${
                    activeFilter !== 'All' ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {category.items.map((tech) => {
                    const isMono =
                      tech.devicon &&
                      MONOCHROME_DEVICONS.some((key) => tech.devicon?.includes(key));

                    return (
                      <div
                        key={tech.name}
                        className="flex min-h-[50px] items-center gap-3 rounded-[16px] border border-slate-900/[0.07] bg-slate-50/85 px-3 py-2 transition-all duration-200 hover:translate-x-1.5 hover:border-brand-blue/25 hover:bg-white hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-brand-gold/30 dark:hover:bg-white/[0.08]"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[1.3rem] shadow-[0_8px_18px_rgba(15,23,42,0.07)] dark:bg-slate-900 dark:shadow-none">
                          {tech.devicon ? (
                            <i
                              className={`${tech.devicon} ${
                                isMono ? 'text-brand-navy dark:text-white' : ''
                              }`}
                            />
                          ) : tech.lucideIcon === 'branch' ? (
                            <GitBranch className="h-4 w-4 text-brand-blue-2 dark:text-blue-400" />
                          ) : tech.lucideIcon === 'monitor' ? (
                            <Monitor className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                          ) : (
                            <ShieldCheck className="h-4 w-4 text-brand-gold" />
                          )}
                        </span>
                        <span className="text-[0.87rem] font-bold text-brand-navy dark:text-slate-100">
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
