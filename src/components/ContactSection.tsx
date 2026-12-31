import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE, PROJECT_TYPES } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [status, setStatus] = useState<{ text: string; tone: 'success' | 'error' } | null>(null);
  const [preparedEmail, setPreparedEmail] = useState<{
    mailtoUrl: string;
    gmailUrl: string;
    plainText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!status || status.tone === 'success') return;
    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopyEmail(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }

  function handleDropdownKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
      } else {
        setHighlightedIdx((prev) => (prev + 1) % PROJECT_TYPES.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
      } else {
        setHighlightedIdx((prev) => (prev - 1 + PROJECT_TYPES.length) % PROJECT_TYPES.length);
      }
    } else if ((e.key === 'Enter' || e.key === ' ') && dropdownOpen) {
      e.preventDefault();
      setProjectType(PROJECT_TYPES[highlightedIdx]);
      setDropdownOpen(false);
    }
  }

  async function handleCopyPreparedMessage() {
    if (!preparedEmail) return;
    try {
      await navigator.clipboard.writeText(preparedEmail.plainText);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !projectType.trim() || !message.trim()) {
      setPreparedEmail(null);
      setStatus({
        text: 'Please Complete All Required Fields, Including Selecting A Project Type.',
        tone: 'error',
      });
      if (!projectType.trim()) {
        triggerRef.current?.focus();
      }
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setPreparedEmail(null);
      setStatus({
        text: 'Please Enter A Valid Email Address.',
        tone: 'error',
      });
      return;
    }

    const rawSubject = `[Portfolio Contact] ${subject.trim()}`;
    const rawBody =
      `Hello Praveen,\n\n` +
      `Name: ${name.trim()}\n` +
      `Email: ${email.trim()}\n` +
      `Project Type: ${projectType.trim()}\n\n` +
      `Message:\n${message.trim()}\n\n` +
      `Best Regards,\n${name.trim()}`;

    const mailSubject = encodeURIComponent(rawSubject);
    const mailBody = encodeURIComponent(rawBody);
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${mailSubject}&body=${mailBody}`;
    const plainText = `To: ${PROFILE.email}\nSubject: ${rawSubject}\n\n${rawBody}`;

    setPreparedEmail({ mailtoUrl, gmailUrl, plainText });
    setStatus({
      text: 'Your Email Is Ready! Choose Gmail Web, Your Default Mail App, Or Copy The Message Below.',
      tone: 'success',
    });

    // Trigger default mail client synchronously inside the user gesture
    const link = document.createElement('a');
    link.href = mailtoUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Dark Luxury Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <SpotlightCard
              variant="dark"
              tilt={false}
              spotlightColor="rgba(212, 175, 55, 0.22)"
              className="flex h-full flex-col justify-between rounded-[32px] border-white/10 bg-gradient-to-br from-[#07111f] via-[#0c162c] to-[#111827] p-8 sm:p-10"
            >
              <div>
                <div className="mb-4 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-gold-2">
                  <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-blue-400 to-brand-gold" />
                  Contact
                </div>

                <h2 className="text-3xl font-black leading-[1.06] tracking-[-0.045em] text-white sm:text-[2.65rem]">
                  Let&rsquo;s Build Something Useful, Elegant, And Intelligent.
                </h2>

                <p className="mt-4 text-[0.96rem] leading-[1.75] text-slate-300">
                  Open To Collaborations, Product Ideas, Software Engineering Roles, UI/UX Upgrades, And AI-Powered Product Concepts.
                </p>
              </div>

              <div className="mt-8 grid gap-3.5">
                {/* Email Card with one-click Copy */}
                <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/10 bg-white/[0.07] p-4 transition-colors hover:border-brand-gold/35 hover:bg-white/[0.1]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    rel="me"
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-300">Email</span>
                      <strong className="mt-0.5 block truncate text-[0.92rem] font-extrabold text-white">
                        {PROFILE.email}
                      </strong>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email Address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-3.5 rounded-[22px] border border-white/10 bg-white/[0.07] p-4 transition-all hover:-translate-y-0.5 hover:border-brand-gold/35 hover:bg-white/[0.1]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-slate-300">LinkedIn</span>
                    <strong className="mt-0.5 block text-[0.92rem] font-extrabold text-white">
                      Connect With Me
                    </strong>
                  </div>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-3.5 rounded-[22px] border border-white/10 bg-white/[0.07] p-4 transition-all hover:-translate-y-0.5 hover:border-brand-gold/35 hover:bg-white/[0.1]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-slate-300">GitHub</span>
                    <strong className="mt-0.5 block text-[0.92rem] font-extrabold text-white">
                      Follow My Engineering Work
                    </strong>
                  </div>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Frosted Glass Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <SpotlightCard tilt={false} className="h-full rounded-[32px] p-7 sm:p-9">
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6">
                  <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-blue dark:text-brand-gold-2">
                    <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-brand-blue-2 to-brand-gold" />
                    Message
                  </div>
                  <h2 className="text-2xl font-black tracking-[-0.04em] text-brand-navy dark:text-white sm:text-[2rem]">
                    Send A Project Message
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-extrabold text-brand-navy dark:text-slate-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter Your Name"
                      required
                      className="min-h-[52px] w-full rounded-2xl border border-slate-900/10 bg-slate-50/90 px-4 text-sm font-medium text-brand-navy outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue-2/40 focus:bg-white focus:ring-4 focus:ring-blue-600/10 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-brand-gold/50 dark:focus:bg-slate-900 dark:focus:ring-brand-gold/10"
                    />
                  </div>

                  <div className="grid gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-extrabold text-brand-navy dark:text-slate-200"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Your Email"
                      required
                      className="min-h-[52px] w-full rounded-2xl border border-slate-900/10 bg-slate-50/90 px-4 text-sm font-medium text-brand-navy outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue-2/40 focus:bg-white focus:ring-4 focus:ring-blue-600/10 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-brand-gold/50 dark:focus:bg-slate-900 dark:focus:ring-brand-gold/10"
                    />
                  </div>

                  <div className="grid gap-2 sm:col-span-2">
                    <label
                      htmlFor="contact-subject"
                      className="text-xs font-extrabold text-brand-navy dark:text-slate-200"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project Discussion, Collaboration, UI/UX, AI Product..."
                      required
                      className="min-h-[52px] w-full rounded-2xl border border-slate-900/10 bg-slate-50/90 px-4 text-sm font-medium text-brand-navy outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue-2/40 focus:bg-white focus:ring-4 focus:ring-blue-600/10 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-brand-gold/50 dark:focus:bg-slate-900 dark:focus:ring-brand-gold/10"
                    />
                  </div>

                  {/* Accessible Custom Project Type Dropdown */}
                  <div className="grid gap-2 sm:col-span-2" ref={dropdownRef}>
                    <label
                      id="project-type-label"
                      onClick={() => triggerRef.current?.focus()}
                      className="cursor-pointer text-xs font-extrabold text-brand-navy dark:text-slate-200"
                    >
                      Project Type
                    </label>

                    <div className="relative">
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={dropdownOpen}
                        aria-labelledby="project-type-label"
                        onClick={() => setDropdownOpen((o) => !o)}
                        onKeyDown={handleDropdownKeyDown}
                        className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl border px-4 text-left text-sm font-bold outline-none transition-all ${
                          dropdownOpen
                            ? 'border-brand-blue-2/45 bg-white ring-4 ring-blue-600/10 dark:border-brand-gold/50 dark:bg-slate-900 dark:ring-brand-gold/10'
                            : 'border-slate-900/10 bg-slate-50/90 hover:border-brand-blue-2/30 dark:border-white/10 dark:bg-white/[0.05] dark:hover:border-brand-gold/30'
                        }`}
                      >
                        <span
                          className={
                            projectType
                              ? 'text-brand-navy dark:text-white'
                              : 'font-medium text-slate-400 dark:text-slate-500'
                          }
                        >
                          {projectType || 'Select A Project Type'}
                        </span>

                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-blue via-brand-blue-2 to-brand-purple text-white shadow-sm">
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              dropdownOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            role="listbox"
                            aria-labelledby="project-type-label"
                            initial={{ opacity: 0, y: 6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.98 }}
                            transition={{ duration: 0.16 }}
                            className="custom-scrollbar absolute inset-x-0 top-[calc(100%+8px)] z-50 flex max-h-56 flex-col gap-1 overflow-y-auto rounded-[20px] border border-slate-900/10 bg-white/95 p-2 shadow-[0_26px_70px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/95 dark:shadow-[0_26px_80px_rgba(0,0,0,0.6)]"
                          >
                            {PROJECT_TYPES.map((option, idx) => {
                              const isSelected = projectType === option;
                              const isHighlighted = highlightedIdx === idx;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onMouseEnter={() => setHighlightedIdx(idx)}
                                  onClick={() => {
                                    setProjectType(option);
                                    setDropdownOpen(false);
                                    triggerRef.current?.focus();
                                  }}
                                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-left text-sm font-bold transition-all ${
                                    isSelected
                                      ? 'bg-blue-600/10 text-brand-blue dark:bg-brand-gold/15 dark:text-brand-gold-2'
                                      : isHighlighted
                                        ? 'translate-x-1 bg-slate-100 text-brand-navy dark:bg-white/10 dark:text-white'
                                        : 'text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  <span>{option}</span>
                                  {isSelected && <Check className="h-4 w-4 shrink-0" />}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-extrabold text-brand-navy dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell Me About Your Idea, Project Scope, Timeline, Or Collaboration..."
                      required
                      rows={5}
                      className="min-h-[140px] w-full resize-y rounded-2xl border border-slate-900/10 bg-slate-50/90 p-4 text-sm font-medium text-brand-navy outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue-2/40 focus:bg-white focus:ring-4 focus:ring-blue-600/10 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-brand-gold/50 dark:focus:bg-slate-900 dark:focus:ring-brand-gold/10"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-7 text-sm font-extrabold text-white shadow-royal transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(37,99,235,0.34)] sm:w-auto"
                  >
                    Prepare Email
                    <Send className="h-4 w-4" />
                  </button>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Opens Gmail Or Your Email App — No Form Data Is Stored.
                  </p>
                </div>

                <AnimatePresence>
                  {status && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className={`mt-4 rounded-2xl border px-4 py-3.5 text-sm font-bold ${
                        status.tone === 'success'
                          ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                          : 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      <p>{status.text}</p>

                      {status.tone === 'success' && preparedEmail && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={preparedEmail.gmailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-blue via-brand-blue-2 to-brand-purple px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                          >
                            Open In Gmail
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>

                          <a
                            href={preparedEmail.mailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-white/90 px-4 py-2 text-xs font-extrabold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Open Mail App
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyPreparedMessage}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-white/90 px-4 py-2 text-xs font-extrabold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white"
                          >
                            {copiedMessage ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                Message Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Message
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
