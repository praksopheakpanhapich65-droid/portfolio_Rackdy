import React, { useEffect } from 'react';
import { PROFILE } from '../data/profile';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel modal-panel--cv">
        <div className="modal-header">
          <div>
            <span className="work-category-chip">Curriculum Vitae</span>
            <h3 id="cv-modal-title" className="modal-title">
              {PROFILE.fullName} — CV
            </h3>
          </div>
          <div className="modal-header-actions">
            <a
              href={PROFILE.cvUrl}
              download="Sy_Rackdy_CV.pdf"
              className="btn-primary-pill btn-sm"
            >
              Download PDF ↓
            </a>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close CV preview"
            >
              ✕
            </button>
          </div>
        </div>

        <iframe
          src={PROFILE.cvUrl}
          title="Sy Rackdy CV Preview"
          className="cv-pdf-frame"
        />
      </div>
    </div>
  );
}
