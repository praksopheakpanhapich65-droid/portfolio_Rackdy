import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import CvModal from './CvModel';

const CV_URL = '/public/images/CV/Sy_Rackdy_CV.pdf';

export default function AboutSection() {
  const [sectionRef, isVisible] = useInView();
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div className="section-label-col reveal-item" style={{ '--delay': '0ms' }}>
          <h2 id="about-heading" className="section-eyebrow">About</h2>
        </div>

        <div className="about-content-col">
          <div className="about-card">
            <div
              className="about-headshot-frame reveal-item"
              style={{ '--delay': '90ms' }}
              role="img"
              aria-label="Formal portrait slot for Sy Rackdy (pending CV image)"
            >
              <span className="about-headshot-monogram" aria-hidden="true">SR</span>
              <span className="about-headshot-caption">CV Portrait Slot</span>
            </div>

            <div className="about-text-block reveal-item" style={{ '--delay': '170ms' }}>
              <p className="about-lead">{PROFILE.aboutIntro}</p>
              <p className="about-subnote">
                Based in {PROFILE.location} — focusing on short-form storytelling,
                clear visual communication, and consistent social publishing across
                TikTok and Facebook.
              </p>

              <button
                type="button"
                className="cv-button"
                onClick={() => setCvOpen(true)}
              >
                View CV
              </button>
            </div>
          </div>
        </div>
      </div>

      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} pdfUrl={CV_URL} />
    </section>
  );
}