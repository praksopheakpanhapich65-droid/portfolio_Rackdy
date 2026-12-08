import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

export default function ExperienceSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header-row reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            <h2 id="experience-heading" className="section-display-title">
              EXPERIENCE &amp; EDUCATION
            </h2>
            <svg className="cobalt-underline-svg" viewBox="0 0 320 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 92 4, 224 4, 314 10"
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

        <div className="experience-stack">
          {PROFILE.experiences.map((item, idx) => (
            <div key={`${item.role}-${idx}`} className="reveal-item" style={{ '--delay': `${80 + idx * 90}ms` }}>
              <Tilt3DCard className="experience-feature-card" maxTilt={4.5} liftPx={5}>
                <div className="exp-card-top">
                  <div className="exp-brand-lockup">
                    <div className="exp-brand-badge" aria-hidden="true">
                      <span className="exp-brand-main">{item.shortBadge}</span>
                      <span className="exp-brand-sub">Academy</span>
                    </div>
                    <div>
                      <h3 className="experience-role">{item.role}</h3>
                      <div className="exp-org-row">
                        <span className="experience-org">{item.organization}</span>
                        <span className="duration-pill">{item.duration}</span>
                      </div>
                      <p className="exp-period">{item.period}</p>
                    </div>
                  </div>
                </div>

                <ul className="experience-points">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Tilt3DCard>
            </div>
          ))}

          {/* Education Cards */}
          <div className="education-grid">
            {PROFILE.education.map((edu, idx) => (
              <div key={edu.institution} className="reveal-item" style={{ '--delay': `${180 + idx * 80}ms` }}>
                <Tilt3DCard className="education-card" maxTilt={5} liftPx={5}>
                  <div className="edu-header">
                    <span className="edu-cap-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                        <path d="M6 12.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
                      </svg>
                    </span>
                    <h3 className="experience-role">{edu.institution}</h3>
                  </div>

                  <div className="edu-degrees-list">
                    {edu.degrees.map((deg) => (
                      <div key={deg.title} className="edu-degree-row">
                        <span className="edu-degree-title">{deg.title}</span>
                        <span className="edu-degree-sep" aria-hidden="true">|</span>
                        <span className="edu-degree-detail">{deg.detail}</span>
                      </div>
                    ))}
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>

          {/* Tools I Use Bar */}
          <div className="tools-strip-card reveal-item" style={{ '--delay': '280ms' }}>
            <h3 className="tools-strip-title">TOOLS I USE</h3>
            <div className="tools-strip-logos">
              {PROFILE.toolsStrip.map((tool) => (
                <div key={tool.name} className="tool-logo-chip" title={tool.name}>
                  <span
                    className="tool-badge-square"
                    style={{ backgroundColor: tool.bg, color: tool.color }}
                  >
                    {tool.abbr}
                  </span>
                  <span className="tool-badge-name">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
