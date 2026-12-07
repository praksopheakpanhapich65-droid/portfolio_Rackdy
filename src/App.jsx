import React from 'react';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero3D />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
