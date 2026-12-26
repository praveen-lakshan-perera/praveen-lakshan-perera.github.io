import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'auto' | 'dark';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'auto',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex gap-6 ${
        isCenter
          ? 'mx-auto max-w-3xl flex-col items-center text-center'
          : 'flex-col justify-between lg:flex-row lg:items-end'
      }`}
    >
      <div className={isCenter ? 'flex flex-col items-center' : ''}>
        <div
          className={`mb-4 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] ${
            isDark
              ? 'text-brand-gold-2'
              : 'text-brand-blue dark:text-brand-gold-2'
          }`}
        >
          <span
            className={`h-[2px] w-8 rounded-full ${
              isDark
                ? 'bg-gradient-to-r from-blue-400 to-brand-gold'
                : 'bg-gradient-to-r from-brand-blue-2 to-brand-gold'
            }`}
          />
          {eyebrow}
        </div>

        <h2
          className={`max-w-2xl text-3xl font-black leading-[1.06] tracking-[-0.045em] sm:text-4xl lg:text-[3.1rem] ${
            isDark ? 'text-white' : 'text-brand-navy dark:text-white'
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`max-w-lg text-base leading-relaxed ${
            isDark
              ? 'text-slate-300'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
