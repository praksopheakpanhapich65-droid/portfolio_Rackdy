import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';

export default function AboutSection() {
  const [sectionRef, isVisible] = useInView();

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
            <div
              className="about-headshot-frame reveal-item"
              style={{ '--delay': '90ms' }}
              aria-hidden="true"
            >
              <span className="about-headshot-monogram">SR</span>
            </div>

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
    </section>
  );
}