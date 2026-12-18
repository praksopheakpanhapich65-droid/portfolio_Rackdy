import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import ProjectBrief from './ProjectBrief';

function CopyButton({ label, value }) {
  const [status, setStatus] = useState('');
  return (
    <button
      type="button"
      className="copy-btn"
      aria-live="polite"
      onBlur={() => setStatus('')}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setStatus('Copied!');
        } catch {
          setStatus('Select the text to copy');
        }
      }}
    >
      {status || label}
    </button>
  );
}

export default function ContactFooter() {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <div>
            <h2 className="footer-display-title" id="contact-heading">
              Let’s work<br /><span>together.</span>
            </h2>
            <p className="footer-sub">
              Need a reel, a launch campaign or a content plan? Tell me what you’re making and who it’s for.
            </p>
            <div className="contact-line">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <CopyButton label="Copy email" value={PROFILE.email} />
            </div>
            <div className="contact-line">
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
            </div>
            <p className="contact-location">{PROFILE.location}</p>
          </div>
          <ProjectBrief />
        </div>
        <div className="footer-bottom-bar">
          <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
