import React from 'react';
import { PROFILE } from '../data/profile';

export default function AboutSection({ onOpenCv }) {
  return (
    <section id="about" className="section section-bordered" aria-labelledby="about-heading">
      <div className="container about-layout">
        <div>
          <h2 className="section-display-title" id="about-heading">About me</h2>
          {PROFILE.aboutParagraphs.map(text => <p key={text}>{text}</p>)}
          <p className="languages">Khmer · Native &nbsp; / &nbsp; English · Intermediate</p>
          <button type="button" className="btn-outline-pill" onClick={onOpenCv}>
            View my CV <span aria-hidden="true">↗</span>
          </button>
        </div>
        <dl className="profile-metrics">
          {PROFILE.achievements.map(({ target, suffix, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{target}{suffix}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
