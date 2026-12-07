import React from 'react';
import { PROFILE } from '../data/profile';

export default function Navbar() {
  return (
    <header className="site-header anim-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark anim-nav-item" style={{ '--delay': '0ms' }} aria-label="Sy Rackdy home">
          SR
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {PROFILE.navLinks.map((item, idx) => (
              <li
                key={item.href}
                className="anim-nav-item"
                style={{ '--delay': `${70 + idx * 55}ms` }}
              >
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn-contact anim-nav-item"
            style={{ '--delay': '240ms' }}
            aria-label={`Contact ${PROFILE.fullName} by email`}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
