import React, { useState } from 'react';
import { PROFILE } from './data/profile';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import AboutSection from './components/AboutSection';
import WorksSection from './components/WorksSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactFooter from './components/ContactFooter';
import CvModal from './components/CvModal';
import WorkPreview from './components/WorkPreview';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const openCv = () => setCvOpen(true);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar onOpenCv={openCv} />
      <main id="main-content">
        <Hero3D onPlay={() => setPreview(PROFILE.motionReels[0])} />
        <WorksSection onPreview={setPreview} />
        <AboutSection onOpenCv={openCv} />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
      </main>
      <ContactFooter />
      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
      {preview && <WorkPreview work={preview} onClose={() => setPreview(null)} />}
    </>
  );
}
