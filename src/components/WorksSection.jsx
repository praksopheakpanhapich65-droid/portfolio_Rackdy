import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

export default function WorksSection({ onPreview }) {
  const [sectionRef, isVisible] = useInView();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredWorks =
    activeFilter === 'All'
      ? PROFILE.selectedWorks
      : PROFILE.selectedWorks.filter((w) => w.category === activeFilter);

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="works-heading"
    >
      <div className="container">
        <div className="works-header-bar reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            <h2 id="works-heading" className="section-display-title">
              SELECTED WORK
            </h2>
            <svg className="cobalt-underline-svg" viewBox="0 0 260 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 74 4, 178 4, 254 10"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg>
          </div>

          <div className="works-filter-group" role="group" aria-label="Filter selected works">
            {PROFILE.workFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <span role="status" className="sr-only">{filteredWorks.length} {filteredWorks.length === 1 ? 'project' : 'projects'}</span>
        <div className="works-grid">
          {filteredWorks.map((work, idx) => (
            <div
              key={work.id}
              className="reveal-item"
              style={{ '--delay': `${idx * 35}ms` }}
            >
              <Tilt3DCard
                className="work-card"
                maxTilt={8}
                liftPx={8}
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${work.title}`}
                onClick={() => onPreview(work)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPreview(work);
                  }
                }}
              >
                <div
                  className={`work-thumb-wrap ${work.isCutoutPortrait ? 'work-thumb-wrap--portrait' : ''}`}
                >
                  {work.isCalendarPreview ? (
                    <div className="work-calendar-mock" aria-hidden="true">
                      <div className="work-cal-head">
                        <span className="cal-dot green" />
                        <span>Future.bit Content Plan</span>
                      </div>
                      <div className="work-cal-rows">
                        {PROFILE.contentCalendar.map((row) => (
                          <div key={row.day} className="work-cal-row">
                            <span className="cal-day">{row.day}</span>
                            <span className="cal-topic">{row.topic}</span>
                            <span className="cal-status">✓ {row.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <img
                      className={`work-img-thumb ${work.isCutoutPortrait ? 'work-img-thumb--cutout' : ''}`}
                      src={work.imageSrc}
                      alt={work.imageAlt || work.title}
                      loading="lazy"
                    />
                  )}

                  {work.views && <span className="work-badge-pill">{work.views} views</span>}
                  <span className="work-open-hint" aria-hidden="true">
                    Preview ↗
                  </span>
                </div>

                <div className="work-card-body">
                  <div className="work-card-top">
                    <h3 className="work-card-title">{work.title}</h3>
                    <span className="work-category-chip">{work.category}</span>
                  </div>
                  <p className="work-card-sub">{work.subtitle}</p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>

        <div className="reel-strip-wrap reveal-item">
          <h3 className="reel-strip-label">Watch the reels</h3>
          <div className="reel-gallery">
            {PROFILE.motionReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                className="poster-card-btn"
                onClick={() => onPreview(reel)}
                aria-label={`Watch ${reel.title}`}
              >
                <img src={reel.poster} className="poster-card" width="432" height="768" alt="" loading="lazy" />
                <span className="reel-play" aria-hidden="true">▶</span>
                <span className="poster-card-caption">{reel.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
