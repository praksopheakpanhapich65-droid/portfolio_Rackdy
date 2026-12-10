import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

export default function WorksSection() {
  const [sectionRef, isVisible] = useInView();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedWork, setSelectedWork] = useState(null);

  const filteredWorks =
    activeFilter === 'All'
      ? PROFILE.selectedWorks
      : PROFILE.selectedWorks.filter((w) => w.category === activeFilter);

  useEffect(() => {
    if (!selectedWork) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedWork]);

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
            {/* <h2 id="works-heading" className="section-display-title">
              SELECTED WORKS
            </h2> */}
            {/* <svg className="cobalt-underline-svg" viewBox="0 0 260 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 74 4, 178 4, 254 10"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg> */}
          </div>

          {/* <div className="works-filter-group" role="tablist" aria-label="Filter selected works">
            {PROFILE.workFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div> */}
        </div>

        {/* 6-Card 3D Interactive Picture Grid */}
        {/* <div className="works-grid">
          {filteredWorks.map((work, idx) => (
            <div
              key={work.id}
              className="reveal-item"
              style={{ '--delay': `${75 + idx * 75}ms` }}
            >
              <Tilt3DCard
                className={`work-card work-card--${work.accent}`}
                maxTilt={8}
                liftPx={8}
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${work.title}`}
                onClick={() => setSelectedWork(work)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedWork(work);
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

                  <span className="work-badge-pill">
                    {work.badge === '98K' ? '★ 98K Views' : work.badge}
                  </span>
                  <span className="work-open-hint" aria-hidden="true">
                    Preview ↗
                  </span>
                </div>

                <div className="work-card-body">
                  <div className="work-card-top">
                    <h3 className="work-card-title">{work.title}</h3>
                    <span className="work-category-chip">{work.category}</span>
                  </div>
                  <p className="work-card-sub">({work.subtitle})</p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div> */}

        {/* Continuous Video Reels Marquee */}
        <div className="reel-strip-wrap reveal-item" style={{ '--delay': '260ms' }}>
          <div className="reel-strip-label">
            <span className="reel-pulse-dot" aria-hidden="true" />
            <span>Motion Reels Showcase · Hover to pause, click any video to watch</span>
          </div>
          <div className="poster-stage poster-marquee">
            <div className="poster-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="poster-group"
                  aria-hidden={copy === 1 ? true : undefined}
                >
                  {PROFILE.motionReels.map((reel) => (
                    <button
                      key={`${copy}-${reel.id}`}
                      type="button"
                      className="poster-card-btn poster-card-btn--reel"
                      onClick={() => setSelectedWork(reel)}
                      tabIndex={copy === 1 ? -1 : 0}
                      aria-label={`Watch ${reel.title}`}
                    >
                      <video
                        className="poster-card poster-card--reel"
                        src={reel.videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                      <span className="poster-card-caption">
                        ▶ {reel.title}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Selected Picture or Video Reel */}
      {selectedWork && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedWork(null);
          }}
        >
          <div className="modal-panel modal-panel--work">
            <div className="modal-header">
              <div>
                <span className="work-category-chip">{selectedWork.category}</span>
                <h3 id="work-modal-title" className="modal-title">
                  {selectedWork.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedWork(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>

            <div className="work-modal-content">
              <div className="work-modal-media">
                {selectedWork.videoSrc ? (
                  <video
                    src={selectedWork.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    className="work-modal-video"
                  />
                ) : selectedWork.imageSrc ? (
                  <div
                    className={`work-modal-img-frame ${selectedWork.isCutoutPortrait ? 'work-modal-img-frame--portrait' : ''}`}
                  >
                    <img
                      src={selectedWork.imageSrc}
                      alt={selectedWork.imageAlt || selectedWork.title}
                      className="work-modal-img"
                    />
                  </div>
                ) : (
                  <div className="work-calendar-mock work-calendar-mock--lg">
                    <div className="work-cal-head">
                      <span className="cal-dot green" />
                      <span>Future.bit Academy — Weekly Content Calendar</span>
                    </div>
                    <div className="work-cal-rows">
                      {PROFILE.contentCalendar.map((row) => (
                        <div key={row.day} className="work-cal-row">
                          <span className="cal-day">{row.day}</span>
                          <span className="cal-type">{row.type}</span>
                          <span className="cal-topic">{row.topic}</span>
                          <span className="cal-format">{row.format}</span>
                          <span className="cal-status">✓ {row.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="work-modal-details">
                <p className="work-modal-sub">{selectedWork.subtitle}</p>
                <p className="work-modal-summary">{selectedWork.summary}</p>
                <div className="work-modal-tags">
                  {selectedWork.deliverables.map((d) => (
                    <span key={d} className="skill-tag">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
