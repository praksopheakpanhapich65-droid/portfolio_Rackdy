import React from 'react';
import { PROFILE } from '../data/profile';
import { useScrollProgress } from '../hooks/useScrollProgress';

export default function Navbar({ onOpenCv }) {
  const { activeSection, scrolled } = useScrollProgress();

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="Sy Rackdy home">SR<span>.</span></a>
        <nav aria-label="Primary navigation">
          <ul className="nav-list">
            {PROFILE.navLinks.map(({ id, label, href }) => (
              <li key={id}>
                <a href={href} className="nav-link" aria-current={activeSection === id ? 'location' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <button type="button" className="nav-link" onClick={onOpenCv}>View CV</button>
          <a className="btn-contact" href="#contact">
            Let’s work together <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
