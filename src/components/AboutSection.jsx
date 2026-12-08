import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

export default function AboutSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header-row reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            <h2 id="about-heading" className="section-display-title">
              ABOUT ME
            </h2>
            <svg className="cobalt-underline-svg" viewBox="0 0 210 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 58 4, 140 3, 204 9"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg>
          </div>
          <svg className="doodle-sparks" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M18 28 L8 16" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M34 20 L34 6" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M48 28 L58 18" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        <div className="about-split-layout">
          <div className="reveal-item" style={{ '--delay': '90ms' }}>
            <Tilt3DCard className="about-photo-card" maxTilt={9} liftPx={8}>
              <div className="about-photo-backdrop" aria-hidden="true" />
              <img
                src={PROFILE.heroImage}
                alt="Portrait of Sy Rackdy"
                className="about-photo-img"
                loading="lazy"
              />
              <div className="about-sticker-chip" aria-hidden="true">
                <img src={PROFILE.avatarIcon} alt="" width="34" height="34" />
                <span>Phnom Penh, KH</span>
              </div>
            </Tilt3DCard>
          </div>

          <div className="about-story-col reveal-item" style={{ '--delay': '180ms' }}>
            {PROFILE.aboutParagraphs.map((para, index) => (
              <p key={index} className={index === 0 ? 'about-lead-para' : 'about-body-para'}>
                {index === 0 ? (
                  <>
                    I&apos;m <strong>Sy Rackdy</strong>, a Content Creator and Digital Marketer based
                    in Phnom Penh, Cambodia, with over 6 months of hands-on experience in social media
                    content creation.
                  </>
                ) : (
                  para
                )}
              </p>
            ))}

            <div className="about-highlights-pills">
              <span className="about-pill">Khmer · Native</span>
              <span className="about-pill">English · Intermediate</span>
              <span className="about-pill">TikTok &amp; Facebook</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
