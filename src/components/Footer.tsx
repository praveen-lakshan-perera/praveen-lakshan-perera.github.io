import { Github, Link2, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Monogram } from './Monogram';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#020617] py-12 text-slate-300">
      <div className="mx-auto w-[min(100%-26px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-3.5 sm:flex-row">
            <Monogram size="sm" />
            <div>
              <strong className="block text-base font-extrabold text-white">
                {PROFILE.fullName} ({PROFILE.initialsName})
              </strong>
              <p className="mt-0.5 text-sm text-slate-400">
                Software Engineer · LexoraTech &amp; LuckyLabs · &copy; {year} Praveen Lakshan Perera
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {[
              { href: PROFILE.biolink, label: 'Bio Link', icon: Link2, external: true },
              { href: PROFILE.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
              { href: PROFILE.github, label: 'GitHub', icon: Github, external: true },
              { href: `mailto:${PROFILE.email}`, label: 'Email', icon: Mail, external: false },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-gold-2 to-brand-gold text-slate-950 transition-transform duration-200 hover:-translate-y-1 hover:shadow-gold"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
