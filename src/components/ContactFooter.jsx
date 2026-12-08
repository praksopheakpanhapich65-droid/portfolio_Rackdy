import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

export default function ContactFooter({ onOpenContact, onOpenCv }) {
  const [footerRef, isVisible] = useInView();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className={`site-footer section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-label="Contact footer"
    >
      <div className="container footer-grid">
        <div className="footer-left reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            <h2 className="footer-display-title">
              LET&apos;S
              <br />
              WORK TOGETHER
            </h2>
            <svg className="cobalt-underline-svg" viewBox="0 0 240 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 78 4, 174 4, 234 10"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg>
          </div>
          <p className="footer-sub">
            {PROFILE.fullName} · {PROFILE.role}
          </p>
        </div>

        <div className="footer-right reveal-item" style={{ '--delay': '120ms' }}>
          <Tilt3DCard className="footer-contact-card" maxTilt={5} liftPx={5}>
            <div className="contact-info-list">
              <div className="contact-info-row">
                <span className="contact-icon" aria-hidden="true">✉</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-link-text">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="copy-mini-btn"
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="contact-info-row">
                <span className="contact-icon" aria-hidden="true">📞</span>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-link-text">
                  {PROFILE.phone}
                </a>
              </div>

              <div className="contact-info-row">
                <span className="contact-icon" aria-hidden="true">📍</span>
                <span className="contact-link-text">{PROFILE.location}</span>
              </div>
            </div>

            <div className="footer-cta-row">
              <button type="button" onClick={onOpenContact} className="btn-primary-pill">
                Contact Me <span className="btn-arrow" aria-hidden="true">↗</span>
              </button>
              <button type="button" onClick={onOpenCv} className="btn-outline-pill">
                View CV <span className="btn-arrow-down" aria-hidden="true">↓</span>
              </button>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      <div className="container footer-bottom-bar">
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
        <span>Built with Node.js, React &amp; Three.js 3D</span>
      </div>
    </footer>
  );
}
