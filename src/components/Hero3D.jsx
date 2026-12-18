import React, { useRef } from 'react';
import { PROFILE } from '../data/profile';
import { usePointerTilt } from './Tilt3DCard';

function ReelButton({ onPlay }) {
  return (
    <button type="button" className="play-reel" onClick={onPlay} aria-label={`Play reel: ${PROFILE.motionReels[0].title}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="reel-ring" d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0" />
        </defs>
        <text>
          <textPath href="#reel-ring" textLength="213">PLAY REEL ✦ PLAY REEL ✦ </textPath>
        </text>
        <path d="M40 29Q37 27 37 32V68Q37 73 41 70L72 52Q75 50 72 48Z" />
      </svg>
    </button>
  );
}

export default function Hero3D({ onPlay }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  usePointerTilt(heroRef, stageRef, { maxTilt: 3 });

  return (
    <section id="top" ref={heroRef} className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {PROFILE.location}
          </p>
          <h1 id="hero-title" className="hero-title">{PROFILE.fullName}<span>.</span></h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-tagline">{PROFILE.tagline}</p>
          <div className="hero-cta-row">
            <a href="#contact" className="btn-primary-pill">
              Let’s work together <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="#work" className="btn-outline-pill">
              View my work <span className="btn-arrow-down" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div ref={stageRef} className="portrait-3d-stage">
            <div className="portrait-window">
              <img src={PROFILE.heroImage} alt="Sy Rackdy" width="435" height="595" fetchPriority="high" />
            </div>
            <svg className="portrait-rays" viewBox="0 0 82 72" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
              <path d="M12 9 50 44M63 6l7 25M5 56l29 7" />
            </svg>
            <svg className="portrait-star" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M40 0Q44 36 80 40Q44 44 40 80Q36 44 0 40Q36 36 40 0" />
            </svg>
          </div>
          <ReelButton onPlay={onPlay} />
        </div>
      </div>
      <div className="service-band">
        <ul className="container">
          {['Content creation', 'Video editing', 'Digital marketing', 'Graphic design'].map(service => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
