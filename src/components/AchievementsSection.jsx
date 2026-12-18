import React from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import Tilt3DCard from './Tilt3DCard';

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
        <div className="section-header-row reveal-item">
          <h2 id="achievements-heading" className="section-display-title">Content planning</h2>
        </div>
        <div className="reveal-item">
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
