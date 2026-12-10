import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

function AnimatedCounter({ target, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(target);
      return undefined;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(eased * target));
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function MetricIcon({ type }) {
  if (type === 'trophy') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4a2 2 0 0 1-2-2V5h4" />
        <path d="M18 9h2a2 2 0 0 0 2-2V5h-4" />
        <path d="M6 5h12v6a6 6 0 0 1-12 0V5Z" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </svg>
    );
  }
  if (type === 'trend') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function AchievementsSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className={`section section-bordered reveal-group ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-header-row reveal-item" style={{ '--delay': '0ms' }}>
          <div className="heading-with-doodle">
            {/* <h2 id="achievements-heading" className="section-display-title">
              ACHIEVEMENTS
            </h2> */}
            {/* <svg className="cobalt-underline-svg" viewBox="0 0 220 18" fill="none" aria-hidden="true">
              <path
                d="M4 11 C 68 4, 154 4, 214 10"
                pathLength="100"
                stroke="#1B4DFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="underline-draw-path"
              />
            </svg> */}
          </div>
          {/* <svg className="doodle-sparks" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M18 28 L8 16" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M34 20 L34 6" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M48 28 L58 18" stroke="#1B4DFF" strokeWidth="3" strokeLinecap="round" />
          </svg> */}
        </div>

        <div className="achievements-grid">
          {/* {PROFILE.achievements.map((item, idx) => (
            <div key={item.label} className="reveal-item" style={{ '--delay': `${80 + idx * 80}ms` }}>
              <Tilt3DCard className="achievement-card" maxTilt={8} liftPx={7}>
                <div className="achievement-top">
                  <span className="achievement-icon" aria-hidden="true">
                    <MetricIcon type={item.icon} />
                  </span>
                  <strong className="achievement-number">
                    <AnimatedCounter target={item.target} suffix={item.suffix} active={isVisible} />
                  </strong>
                </div>
                <p className="achievement-label">{item.label}</p>
              </Tilt3DCard>
            </div>
          ))} */}
        </div>

        {/* Content Planning Example + Tilted 3D Storyboard Card */}
        <div className="planning-showcase reveal-item" style={{ '--delay': '240ms' }}>
          <h3 className="planning-subheading">CONTENT PLANNING EXAMPLE</h3>

          <div className="planning-split">
            <Tilt3DCard className="calendar-table-card" maxTilt={3.5} liftPx={4}>
              <div className="calendar-sheet-bar">
                <span className="sheet-badge" aria-hidden="true">
                  Sheets
                </span>
                <strong>Future.bit Academy — Content Calendar</strong>
              </div>
              <div className="calendar-table-wrap">
                <table className="calendar-table">
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Content Type</th>
                      <th>Topic</th>
                      <th>Format</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROFILE.contentCalendar.map((row) => (
                      <tr key={row.day}>
                        <td className="td-bold">{row.day}</td>
                        <td>{row.type}</td>
                        <td>{row.topic}</td>
                        <td>{row.format}</td>
                        <td>
                          <span className="status-posted-pill">✓ {row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Tilt3DCard>

            <Tilt3DCard className="storyboard-3d-card" maxTilt={11} liftPx={10}>
              <div className="storyboard-sheet">
                <span className="storyboard-title">Storyboard</span>
                <div className="storyboard-frames">
                  <div className="sb-frame">
                    <span className="sb-frame-num">01 Hook</span>
                    <div className="sb-sketch sb-sketch--talk" />
                  </div>
                  <div className="sb-frame">
                    <span className="sb-frame-num">02 Demo</span>
                    <div className="sb-sketch sb-sketch--ui" />
                  </div>
                  <div className="sb-frame">
                    <span className="sb-frame-num">03 Tip</span>
                    <div className="sb-sketch sb-sketch--note" />
                  </div>
                  <div className="sb-frame">
                    <span className="sb-frame-num">04 CTA</span>
                    <div className="sb-sketch sb-sketch--cta" />
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
