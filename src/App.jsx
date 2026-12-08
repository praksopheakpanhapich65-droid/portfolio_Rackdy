import React, { useState } from 'react';
import { useScrollProgress } from './hooks/useScrollProgress';
import Scene3DCanvas from './components/Scene3DCanvas';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import AboutSection from './components/AboutSection';
import WorksSection from './components/WorksSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactFooter from './components/ContactFooter';
import CvModal from './components/CvModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const { progress, activeSection, scrolled } = useScrollProgress();
  const [cvOpen, setCvOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="page-shell">
      <Scene3DCanvas />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        progress={progress}
        scrolled={scrolled}
        onOpenContact={() => setContactOpen(true)}
      />

      <main id="main-content" className="main-content-layer">
        <Hero3D onOpenCv={() => setCvOpen(true)} />
        <AboutSection />
        <WorksSection />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
      </main>

      <ContactFooter
        onOpenContact={() => setContactOpen(true)}
        onOpenCv={() => setCvOpen(true)}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
