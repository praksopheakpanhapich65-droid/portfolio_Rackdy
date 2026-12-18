import React from 'react';
import { PROFILE } from '../data/profile';
import PreviewDialog from './PreviewDialog';

export default function WorkPreview({ work, onClose }) {
  return (
    <PreviewDialog title={work.title} label={work.category} onClose={onClose}>
      <div className="work-modal-content">
        {work.videoSrc ? (
          <video
            src={work.videoSrc}
            poster={work.poster}
            controls
            autoPlay
            playsInline
            className="work-modal-video"
          />
        ) : work.imageSrc ? (
          <div className={`work-modal-img-frame ${work.isCutoutPortrait ? 'work-modal-img-frame--portrait' : ''}`}>
            <img src={work.imageSrc} alt={work.imageAlt} className="work-modal-img" />
          </div>
        ) : (
          <div className="work-calendar-mock work-calendar-mock--lg">
            <strong>Future.bit Academy · Weekly content calendar</strong>
            {PROFILE.contentCalendar.map((row) => (
              <div key={row.day} className="work-cal-row">
                <span className="cal-day">{row.day}</span>
                <span>{row.type}</span>
                <span className="cal-topic">{row.topic}</span>
                <span>{row.format}</span>
                <span className="cal-status">✓ {row.status}</span>
              </div>
            ))}
          </div>
        )}
        <div className="work-modal-details">
          <p className="work-modal-sub">{work.subtitle}</p>
          <p className="work-modal-summary">{work.summary}</p>
          <div className="work-modal-tags">
            {work.deliverables.map(tag => <span key={tag} className="skill-tag">{tag}</span>)}
          </div>
        </div>
        <a className="preview-inquiry" href="#contact" onClick={onClose}>
          Let’s work together <span aria-hidden="true">↗</span>
        </a>
      </div>
    </PreviewDialog>
  );
}
