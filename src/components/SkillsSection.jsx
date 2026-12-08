import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

function SkillIcon({ type }) {
  switch (type) {
    case 'pen':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 20h18" />
          <path d="M7 16v-4" />
          <path d="M12 16V8" />
          <path d="M17 16V4" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="14" height="12" rx="2.5" />
          <path d="m16 10 6-3v10l-6-3Z" />
        </svg>
      );
    case 'palette':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r=".8" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".8" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".8" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".8" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.1-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6Z" />
        </svg>
      );
    case 'share':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 10h18" />
          <path d="M10 4v16" />
        </svg>
      );
  }
}

export default function SkillsSection() {
  const [sectionRef, isVisible] = useInView();

  const handleVideoHover = (e, play) => {
    const vid = e.currentTarget.querySelector('video');
    if (!vid) return;
    if (play) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header-row reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            <h2 id="skills-heading" className="section-display-title">
              SKILLS &amp; TOOLS
            </h2>
            <svg className="cobalt-underline-svg" viewBox="0 0 240 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 72 4, 168 4, 234 10"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg>
          </div>
        </div>

        <div className="skills-rows">
          {PROFILE.skillGroups.map((group, rowIdx) => (
            <div
              key={group.category}
              className="skill-row reveal-item"
              style={{ '--delay': `${80 + rowIdx * 75}ms` }}
            >
              <div className="skill-category-badge">
                <span className="skill-cat-icon" aria-hidden="true">
                  <SkillIcon type={group.icon} />
                </span>
                <h3 className="skill-row-title">{group.category}</h3>
              </div>

              <ul className="skill-tag-list">
                {group.items.map((skill, tagIdx) => (
                  <li
                    key={skill}
                    className="skill-tag"
                    style={{ '--tag-delay': `${130 + rowIdx * 75 + tagIdx * 45}ms` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3-Card Production Workflow Strip matching mockup bottom strip */}
        <div className="workflow-strip-grid">
          {PROFILE.workflowCards.map((card, idx) => (
            <div
              key={card.title}
              className="reveal-item"
              style={{ '--delay': `${240 + idx * 80}ms` }}
              onMouseEnter={(e) => handleVideoHover(e, true)}
              onMouseLeave={(e) => handleVideoHover(e, false)}
            >
              <Tilt3DCard className="workflow-card" maxTilt={7} liftPx={6}>
                {card.isChecklist ? (
                  <div className="workflow-checklist-mock">
                    <p className="checklist-head">Content Plan</p>
                    <ul>
                      <li>☑ Idea</li>
                      <li>☑ Script</li>
                      <li>☑ Shoot</li>
                      <li>☑ Edit</li>
                      <li>☑ Publish</li>
                    </ul>
                  </div>
                ) : (
                  <video
                    className="workflow-video"
                    src={card.videoSrc}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                )}
                <div className="workflow-card-overlay">
                  <span className="workflow-tag">{card.tag}</span>
                  <h4 className="workflow-title">{card.title}</h4>
                  <p className="workflow-sub">{card.subtitle}</p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
