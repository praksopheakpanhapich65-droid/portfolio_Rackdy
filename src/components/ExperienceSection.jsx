import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';

export default function ExperienceSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container about-grid">
        <div className="section-label-col reveal-item" style={{ '--delay': '0ms' }}>
          <h2 id="experience-heading" className="section-eyebrow">
            Experience &amp; Education
          </h2>
        </div>

        <div className="experience-col">
          <div className="experience-list">
            {PROFILE.experiences.map((item, idx) => (
              <article
                key={`${item.role}-${idx}`}
                className="experience-item reveal-item"
                style={{ '--delay': `${100 + idx * 110}ms` }}
              >
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-org">{item.organization}</p>
                  </div>
                  <span className="duration-pill">{item.duration}</span>
                </div>
                <ul className="experience-points">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <article
            className="education-card reveal-item"
            style={{ '--delay': '310ms' }}
            aria-label="Education"
          >
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{PROFILE.education.institution}</h3>
                <p className="experience-org">{PROFILE.education.label}</p>
              </div>
              <span className="location-tag">{PROFILE.education.location}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
