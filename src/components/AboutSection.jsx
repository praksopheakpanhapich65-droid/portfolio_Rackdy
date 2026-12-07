import React, { useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import RackdyCV from './RackdyCV';

const CV_URL = '/images/CV/Sy_Rackdy_CV.pdf';

export default function AboutSection() {
  const [sectionRef, isVisible] = useInView();
  const dialogRef = useRef(null);
  const [cvOpen, setCvOpen] = useState(false);

  function openCv() {
    dialogRef.current.showModal();
    setCvOpen(true);
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div
          className="section-label-col reveal-item"
          style={{ '--delay': '0ms' }}
        >
          <h2 id="about-heading" className="section-eyebrow">About</h2>
        </div>

        <div className="about-content-col">
          <div className="about-card">
            <button
            type="button"
                
                aria-haspopup="dialog"
                onClick={openCv}
              className="about-headshot-frame reveal-item cv-button"
              style={{ '--delay': '90ms' }}
              role="img"
              aria-label="Formal portrait slot for Sy Rackdy (pending CV image)"
            >
              <span className="about-headshot-monogram" aria-hidden="true">
                SR
              </span>
              <span className="about-headshot-caption">CV Portrait Slot</span>
            </button>

            <div
              className="about-text-block reveal-item"
              style={{ '--delay': '170ms' }}
            >
              <p className="about-lead">{PROFILE.aboutIntro}</p>
              <p className="about-subnote">
                Based in {PROFILE.location} — focusing on short-form storytelling,
                clear visual communication, and consistent social publishing across
                TikTok and Facebook.
              </p>

              
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="about-cv-dialog"
        aria-labelledby="about-cv-title"
        onClose={() => setCvOpen(false)}
      >
       
        
        <div>
          <h2 id="about-cv-title">Sy Rackdy’s CV</h2>
          <a href={CV_URL} target="_blank" rel="noreferrer">
            Open PDF ↗
          </a>
          <button type="button" onClick={() => dialogRef.current.close()}>
            Close
          </button>
        </div>
       
     
        

        
          
     
   
        
      </dialog>
    </section>
  );
}