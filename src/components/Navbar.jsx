import React from 'react';
import { PROFILE } from '../data/profile';

export default function Navbar({ activeSection, progress, scrolled, onOpenContact }) {
  return (
    <header className={`site-header anim-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-mark anim-nav-item"
          style={{ '--delay': '0ms' }}
          aria-label="Sy Rackdy home"
        >
          SR
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {PROFILE.navLinks.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.href}
                  className="anim-nav-item"
                  style={{ '--delay': `${70 + idx * 55}ms` }}
                >
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={onOpenContact}
            className="btn-contact anim-nav-item"
            style={{ '--delay': '260ms' }}
            aria-label={`Contact ${PROFILE.fullName}`}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
