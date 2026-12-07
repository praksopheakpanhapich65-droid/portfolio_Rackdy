import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';

export default function ContactFooter() {
  const [footerRef, isVisible] = useInView();

  return (
    <footer
      ref={footerRef}
      className={`site-footer section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-label="Contact footer"
    >
      <div className="container footer-inner">
        <div className="footer-copy reveal-item" style={{ '--delay': '0ms' }}>
          <p className="footer-heading">Let&apos;s create something together</p>
          <p className="footer-sub">
            {PROFILE.fullName} · {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="footer-actions reveal-item" style={{ '--delay': '130ms' }}>
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn-contact btn-contact-lg"
            aria-label={`Email ${PROFILE.fullName}`}
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
