import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Monogram } from './Monogram';

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
      let current = 'home';
      for (const sec of sections) {
        if (window.scrollY >= sec.offsetTop - 180) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[100] h-[2.5px] origin-left bg-gradient-to-r from-brand-blue-2 via-brand-gold to-brand-purple shadow-[0_0_14px_rgba(212,175,55,0.45)]"
      />

      <header
        className={`fixed inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'top-2.5' : 'top-4 sm:top-5'
        }`}
      >
        <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
          <nav
            aria-label="PRIMARY NAVIGATION"
            className={`relative flex min-h-[66px] items-center justify-between gap-3 rounded-full border px-3 py-2 uppercase backdrop-blur-2xl transition-all duration-300 sm:min-h-[72px] sm:pl-3.5 sm:pr-3 ${
              scrolled
                ? 'border-slate-900/10 bg-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.12)] dark:border-white/15 dark:bg-[#070f21]/90 dark:shadow-[0_22px_70px_rgba(0,0,0,0.65)]'
                : 'border-slate-900/10 bg-white/80 shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#070f21]/80 dark:shadow-[0_24px_80px_rgba(0,0,0,0.55)]'
            }`}
          >
            {/* Brand */}
            <a href="#home" className="flex shrink-0 items-center gap-3 focus:outline-none">
              <Monogram size="sm" />
              <span className="hidden flex-col sm:flex">
                <strong className="text-[0.86rem] font-extrabold tracking-[0.04em] text-brand-navy dark:text-white">
                  {PROFILE.name}
                </strong>
                <span className="text-[0.65rem] font-bold tracking-[0.1em] text-slate-500 dark:text-slate-400">
                  {PROFILE.role}
                </span>
              </span>
            </a>

            {/* Desktop Pill Nav */}
            <div className="hidden items-center gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/85 p-1.5 dark:border-white/10 dark:bg-white/[0.05] lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 text-[0.74rem] font-extrabold tracking-[0.08em] transition-colors ${
                      isActive
                        ? 'text-brand-navy dark:text-white'
                        : 'text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-slate-900/[0.07] bg-white shadow-[0_6px_18px_rgba(15,23,42,0.09)] dark:border-brand-gold/45 dark:bg-transparent dark:bg-gradient-to-r dark:from-[#1e3a8a] dark:via-[#2563eb] dark:to-[#4f46e5] dark:shadow-[0_8px_24px_rgba(37,99,235,0.4)]"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open Quick Command Palette"
                title="Quick Command (Ctrl+K)"
                className="hidden h-10 items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/80 px-3 text-xs font-extrabold tracking-[0.06em] text-slate-600 transition-all hover:-translate-y-0.5 hover:border-brand-blue-2/35 hover:text-brand-navy dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-brand-gold/40 dark:hover:text-white md:inline-flex"
              >
                <Command className="h-3.5 w-3.5 text-brand-gold" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch To Light Mode' : 'Switch To Dark Mode'}
                title={theme === 'dark' ? 'Switch To Light Mode' : 'Switch To Dark Mode'}
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-900/10 bg-white/80 text-brand-navy transition-all hover:-translate-y-0.5 hover:border-brand-blue-2/35 hover:shadow-md dark:border-white/15 dark:bg-white/[0.06] dark:text-brand-gold-2 dark:hover:border-brand-gold/45"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="h-[17px] w-[17px]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="h-[17px] w-[17px]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-5 py-2.5 text-[0.76rem] font-extrabold tracking-[0.08em] text-white shadow-royal transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
              >
                LINKEDIN
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open Navigation Menu"
                aria-expanded={mobileOpen}
                className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-navy text-white transition-transform active:scale-95 dark:bg-white dark:text-brand-navy lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[120] bg-slate-950/65 p-4 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-md rounded-[28px] border border-slate-900/10 bg-white p-6 uppercase shadow-2xl dark:border-white/10 dark:bg-[#070f21]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Monogram size="sm" />
                  <div>
                    <p className="text-sm font-extrabold tracking-[0.05em] text-brand-navy dark:text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-[0.7rem] font-bold tracking-[0.1em] text-slate-500 dark:text-slate-400">
                      NAVIGATION
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Navigation Menu"
                  className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-navy text-white dark:bg-white/10 dark:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-2.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-xs font-extrabold tracking-[0.09em] transition-colors ${
                      activeSection === link.id
                        ? 'bg-blue-600/10 text-brand-blue dark:bg-brand-gold/15 dark:text-brand-gold-2'
                        : 'bg-slate-50 text-brand-navy hover:bg-slate-100 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    {link.label}
                    <ArrowRight className="h-4 w-4 opacity-70" />
                  </a>
                ))}
              </div>

              <div className="mt-5 flex gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-5 py-3 text-xs font-extrabold tracking-[0.08em] text-white shadow-royal"
                >
                  LINKEDIN
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-gold-2 to-brand-gold px-5 py-3 text-xs font-extrabold tracking-[0.08em] text-slate-950"
                >
                  LET&rsquo;S TALK
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
