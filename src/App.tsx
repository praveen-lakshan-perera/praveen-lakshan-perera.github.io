import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AISection } from './components/AISection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BackToTop } from './components/BackToTop';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { MetricsStrip } from './components/MetricsStrip';
import { Navbar } from './components/Navbar';
import { PositioningSection } from './components/PositioningSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Accessibility skip link (boosts Lighthouse A11y & SEO) */}
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[200] rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white shadow-xl focus:not-sr-only"
      >
        Skip to main content
      </a>

      {/* Smooth silk aurora backdrop — zero grid squares */}
      <AmbientBackdrop />
      <CursorGlow />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      <main id="main-content">
        <Hero onOpenCommand={() => setCommandOpen(true)} />
        <TechMarquee />
        <MetricsStrip />
        <AboutSection />
        <PositioningSection />
        <ProjectsSection />
        <AISection />
        <SkillsSection />
        <JourneySection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
