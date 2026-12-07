import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';

export default function SkillsSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container about-grid">
        <div className="section-label-col reveal-item" style={{ '--delay': '0ms' }}>
          <h2 id="skills-heading" className="section-eyebrow">
            Skills
          </h2>
        </div>

        <div className="skills-rows">
          {PROFILE.skillGroups.map((group, rowIdx) => (
            <div
              key={group.category}
              className="skill-row reveal-item"
              style={{ '--delay': `${90 + rowIdx * 95}ms` }}
            >
              <h3 className="skill-row-title">{group.category}</h3>
              <ul className="skill-tag-list">
                {group.items.map((skill, tagIdx) => (
                  <li
                    key={skill}
                    className="skill-tag"
                    style={{ '--tag-delay': `${150 + rowIdx * 95 + tagIdx * 45}ms` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
