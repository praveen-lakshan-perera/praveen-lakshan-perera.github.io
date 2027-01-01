import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Command,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Monogram } from './Monogram';
import { SpotlightCard } from './SpotlightCard';

interface FooterProps {
  onOpenCommand: () => void;
}

function useSriLankaClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime('GMT+5:30');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Footer({ onOpenCommand }: FooterProps) {
  const { theme, toggleTheme } = useTheme();
  const year = new Date().getFullYear();
  const localTime = useSriLankaClock();

  const productLinks = [
    { label: 'CLERVYN (.NET 8)', href: '#projects', external: false, live: true },
    { label: 'LexoraTech Studio', href: 'https://lexoratech.com/', external: true, live: true },
    { label: 'Lexora Store', href: 'https://www.lexoratech.store/', external: true, live: true },
    { label: 'Lexora Apps', href: 'https://apps.lexoratech.com/', external: true, live: true },
    { label: 'Luxenova Mobile', href: '#projects', external: false, live: false },
    { label: 'Nimithi AI', href: '#projects', external: false, live: false },
  ];

  const socials = [
    { href: PROFILE.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: PROFILE.github, label: 'GitHub', icon: Github },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-slate-900/10 bg-gradient-to-b from-[#f3f6ff] via-[#fbfcff] to-[#e9efff] pt-14 text-slate-600 transition-colors duration-300 dark:border-white/10 dark:from-[#030714] dark:via-[#060d22] dark:to-[#020510] dark:text-slate-300 sm:pt-16">
      {/* Top Luminous Gold & Sapphire Specular Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-blue-2/50 to-transparent dark:via-brand-gold/70"
      />

      {/* Rich Atmospheric Silk Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(37,99,235,0.26),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(212,175,55,0.22),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        {/* Sculptural 3-Panel Glass Bento Footer Grid */}
        <div className="grid gap-5 pb-12 lg:grid-cols-12">
          {/* Panel A: Brand & Interactive Social Pill Deck (5 cols) */}
          <SpotlightCard
            tilt={false}
            className="flex flex-col justify-between rounded-[28px] p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <a href="#home" className="inline-flex items-center gap-3.5">
                <Monogram size="sm" className="h-12 w-12" />
                <div>
                  <strong className="block text-[1.08rem] font-black tracking-[-0.025em] text-brand-navy dark:text-white">
                    {PROFILE.fullName}
                  </strong>
                  <span className="block text-xs font-bold text-brand-blue dark:text-brand-gold-2">
                    {PROFILE.initialsName} · Software Engineer
                  </span>
                </div>
              </a>

              <p className="mt-4 text-sm leading-[1.78] text-slate-600 dark:text-slate-300">
                Co-Founder Of LexoraTech &amp; Creator At Lucky Builds. Crafting Scalable Web Platforms, Native Windows &amp; Mobile Apps, And AI-Driven Product Experiences.
              </p>
            </div>

            {/* Labeled Luxury Social Action Pills */}
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-900/[0.08] bg-slate-50/90 px-3.5 py-2.5 text-xs font-extrabold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-purple hover:text-white hover:shadow-royal dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-brand-gold/50 dark:hover:from-brand-gold-2 dark:hover:to-brand-gold dark:hover:text-slate-950 dark:hover:shadow-gold"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Panel B: Unified Directory & Flagship Products Panel (4 cols) */}
          <SpotlightCard
            tilt={false}
            className="rounded-[28px] p-6 sm:p-7 lg:col-span-4"
          >
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-blue dark:text-brand-gold-2">
                  Navigation
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="group inline-flex items-center gap-2 text-[0.84rem] font-bold text-slate-600 transition-colors hover:text-brand-navy dark:text-slate-300 dark:hover:text-white"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-blue/40 transition-all group-hover:w-3 group-hover:bg-brand-blue-2 dark:bg-brand-gold/50 dark:group-hover:bg-brand-gold" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#faq"
                      className="group inline-flex items-center gap-2 text-[0.84rem] font-bold text-slate-600 transition-colors hover:text-brand-navy dark:text-slate-300 dark:hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-blue/40 transition-all group-hover:w-3 group-hover:bg-brand-blue-2 dark:bg-brand-gold/50 dark:group-hover:bg-brand-gold" />
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-blue dark:text-brand-gold-2">
                  Products
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {productLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="group inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-slate-600 transition-colors hover:text-brand-navy dark:text-slate-300 dark:hover:text-white"
                      >
                        {item.live && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        )}
                        <span className="truncate">{item.label}</span>
                        {item.external && (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue dark:group-hover:text-brand-gold-2" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>

          {/* Panel C: Live Studio Console Card (3 cols) */}
          <SpotlightCard
            tilt={false}
            spotlightColor="rgba(212, 175, 55, 0.16)"
            className="flex flex-col justify-between rounded-[28px] p-6 lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-blue dark:text-brand-gold-2">
                  Live Studio
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.65rem] font-extrabold text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-900/[0.08] bg-slate-50/90 p-3.5 dark:border-white/10 dark:bg-white/[0.05]">
                <div className="flex items-center gap-2 text-xs font-extrabold text-brand-navy dark:text-white">
                  <MapPin className="h-3.5 w-3.5 text-brand-gold" />
                  {PROFILE.location}
                </div>
                <div className="mt-1.5 font-mono text-lg font-black tracking-[-0.03em] text-brand-blue dark:text-brand-gold-2">
                  {localTime || 'GMT+5:30'}
                </div>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                rel="me"
                className="mt-3 flex items-center gap-2 rounded-xl border border-slate-900/[0.07] bg-slate-50/70 px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-brand-blue/30 hover:bg-white hover:text-brand-blue dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-brand-gold/40 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-blue-2 dark:text-blue-400" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
            </div>

            {/* Interactive Controls Row */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onOpenCommand}
                className="flex items-center justify-between gap-1 rounded-xl border border-slate-900/10 bg-white/90 px-3 py-2.5 text-[0.72rem] font-extrabold text-brand-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-none dark:hover:border-brand-gold/45"
              >
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
                  Cmd
                </span>
                <kbd className="inline-flex items-center rounded border border-slate-900/10 bg-slate-100 px-1 py-0.5 font-mono text-[0.62rem] dark:border-white/15 dark:bg-white/10">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/90 px-3 py-2.5 text-[0.72rem] font-extrabold text-brand-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 dark:border-white/10 dark:bg-white/[0.06] dark:text-brand-gold-2 dark:shadow-none dark:hover:border-brand-gold/45"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex items-center justify-center border-t border-slate-900/10 py-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <p>
            &copy; {year}{' '}
            <strong className="font-extrabold text-brand-navy dark:text-slate-200">
              {PROFILE.fullName} ( {PROFILE.initialsName} )
            </strong>
            . All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Luminous Metallic Gradient Editorial Signature */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pb-3 pt-1 text-center"
        style={{
          maskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
        }}
      >
        <span className="inline-block whitespace-nowrap bg-gradient-to-r from-brand-blue/20 via-brand-purple/15 to-brand-gold/25 bg-clip-text text-[clamp(2.2rem,8.6vw,7.1rem)] font-black leading-[0.88] tracking-[-0.06em] text-transparent dark:from-blue-400/20 dark:via-indigo-300/15 dark:to-brand-gold/25">
          PRAVEEN LAKSHAN PERERA
        </span>
      </div>
    </footer>
  );
}
