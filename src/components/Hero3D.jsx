import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import Tilt3DCard from './Tilt3DCard';

const PERSPECTIVE_PX = 1100;
const BLOB_Z = -48;
const ARC_Z = -26;
const PORTRAIT_Z = 0;
const COLLAGE_Z = 44;
const BADGE_Z = 68;
const MAX_TILT_DEG = 5.5;

function restingScaleForZ(z) {
  return (PERSPECTIVE_PX - z) / PERSPECTIVE_PX;
}

function StatIcon({ type }) {
  if (type === 'briefcase') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2.5" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 13h18" />
      </svg>
    );
  }
  if (type === 'eye') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 21 8 12 13 3 8 12 3" />
      <polyline points="3 12.5 12 17.5 21 12.5" />
      <polyline points="3 17 12 22 21 17" />
    </svg>
  );
}

export default function Hero3D({ onOpenCv }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const blobRef = useRef(null);
  const arcRef = useRef(null);
  const portraitRef = useRef(null);
  const collageRef = useRef(null);
  const badgesRef = useRef(null);
  const [interactiveMotion, setInteractiveMotion] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      setInteractiveMotion(hoverQuery.matches && !reducedQuery.matches);
    };

    updateCapability();
    hoverQuery.addEventListener('change', updateCapability);
    reducedQuery.addEventListener('change', updateCapability);

    return () => {
      hoverQuery.removeEventListener('change', updateCapability);
      reducedQuery.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    const stageEl = stageRef.current;
    const blobEl = blobRef.current;
    const arcEl = arcRef.current;
    const portraitEl = portraitRef.current;
    const collageEl = collageRef.current;
    const badgesEl = badgesRef.current;

    if (!stageEl || !blobEl || !arcEl || !portraitEl || !collageEl || !badgesEl) {
      return undefined;
    }

    const applyTransforms = (nx, ny) => {
      const rotateY = nx * MAX_TILT_DEG;
      const rotateX = -ny * MAX_TILT_DEG;

      stageEl.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg)`;

      blobEl.style.transform = `translate3d(${(nx * -6).toFixed(2)}px, ${(ny * -6).toFixed(2)}px, ${BLOB_Z}px) scale(${restingScaleForZ(BLOB_Z).toFixed(5)})`;
      arcEl.style.transform = `translate3d(${(nx * 3).toFixed(2)}px, ${(ny * 3).toFixed(2)}px, ${ARC_Z}px) scale(${restingScaleForZ(ARC_Z).toFixed(5)})`;
      portraitEl.style.transform = `translate3d(${(nx * 7).toFixed(2)}px, ${(ny * 7).toFixed(2)}px, ${PORTRAIT_Z}px)`;
      collageEl.style.transform = `translate3d(${(nx * 13).toFixed(2)}px, ${(ny * 13).toFixed(2)}px, ${COLLAGE_Z}px) scale(${restingScaleForZ(COLLAGE_Z).toFixed(5)})`;
      badgesEl.style.transform = `translate3d(${(nx * 18).toFixed(2)}px, ${(ny * 18).toFixed(2)}px, ${BADGE_Z}px) scale(${restingScaleForZ(BADGE_Z).toFixed(5)})`;
    };

    if (!interactiveMotion) {
      applyTransforms(0, 0);
      return undefined;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      applyTransforms(currentX, currentY);

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyTransforms(currentX, currentY);
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const heroEl = heroRef.current;
    const onPointerMove = (e) => {
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const rawX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const rawY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, rawX));
      targetY = Math.max(-1, Math.min(1, rawY));
      scheduleTick();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    heroEl?.addEventListener('pointermove', onPointerMove);
    heroEl?.addEventListener('pointerleave', onPointerLeave);
    applyTransforms(0, 0);

    return () => {
      heroEl?.removeEventListener('pointermove', onPointerMove);
      heroEl?.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [interactiveMotion]);

  return (
    <section id="top" ref={heroRef} className="hero-section" aria-label="Hero introduction">
      <div className="container">
        <div className="hero-grid">
          {/* Left: Eyebrow pill, condensed display name, role, tagline & CTAs */}
          <div className="hero-copy">
            <span className="hero-eyebrow-pill anim-hero-fade" style={{ '--delay': '30ms' }}>
              {PROFILE.eyebrow}
            </span>

            <h1 className="hero-title">
              <span className="hero-title-mask">
                <span className="hero-title-line anim-hero-line" style={{ '--delay': '80ms' }}>
                  {PROFILE.firstName}
                </span>
              </span>
              <span className="hero-title-mask">
                <span className="hero-title-line anim-hero-line" style={{ '--delay': '170ms' }}>
                  {PROFILE.lastName}
                </span>
              </span>
            </h1>

            <div className="hero-meta anim-hero-fade" style={{ '--delay': '260ms' }}>
              <p className="hero-role">{PROFILE.role}</p>
              <p className="hero-tagline">{PROFILE.tagline}</p>
            </div>

            <div className="hero-cta-row anim-hero-fade" style={{ '--delay': '350ms' }}>
              <a href="#work" className="btn-primary-pill">
                View my work <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <button type="button" onClick={onOpenCv} className="btn-outline-pill">
                Download CV <span className="btn-arrow-down" aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          {/* Right: Multi-layer 3D parallax portrait stage */}
          <div className="hero-visual-wrap anim-hero-stage">
            <div ref={stageRef} className="portrait-3d-stage">
              {/* Layer 0 (Deepest): Organic cobalt blob + cobalt doodle spark rays */}
              <div ref={blobRef} className="layer-cobalt-backdrop" aria-hidden="true">
                <div className="cobalt-blob-shape" />
                <svg className="hero-doodle-rays" viewBox="0 0 120 120" fill="none">
                  <path d="M22 46 L10 34" stroke="#1B4DFF" strokeWidth="4" strokeLinecap="round" />
                  <path d="M40 24 L38 8" stroke="#1B4DFF" strokeWidth="4" strokeLinecap="round" />
                  <path d="M62 28 L76 16" stroke="#1B4DFF" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>

              {/* Layer 1 (Back): Gold mirror rim arc */}
              <div ref={arcRef} className="layer-gold-arc" aria-hidden="true">
                <svg
                  viewBox="0 0 540 680"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gold-arc-svg"
                >
                  <path
                    d="M 118 598 C 36 472, 34 252, 134 128 C 232 6, 424 -4, 536 96"
                    pathLength="100"
                    stroke="#C7A150"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="gold-arc-path"
                  />
                </svg>
              </div>

              {/* Layer 2 (Middle): Full color cutout */}
              <div ref={portraitRef} className="layer-portrait">
                <img
                  src={PROFILE.heroImage}
                  alt="Sy Rackdy taking a mirror selfie wearing round glasses and holding a gold smartphone"
                  width="435"
                  height="595"
                  className="portrait-img anim-portrait-in"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>

              {/* Layer 3 (Front): Grayscale diagonal glasses slice with yellow & cobalt accents */}
              <div ref={collageRef} className="layer-collage" aria-hidden="true">
                <div className="glasses-slice-clip anim-slice-in">
                  <img
                    src={PROFILE.heroImage}
                    alt=""
                    width="435"
                    height="595"
                    className="portrait-img portrait-img-gray"
                  />
                </div>

                <svg
                  viewBox="0 0 435 595"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="slice-edge-svg anim-slice-in"
                >
                  <line x1="78.3" y1="155.9" x2="365.4" y2="55.9" stroke="#F4C414" strokeWidth="2.4" />
                  <line x1="78.3" y1="188.6" x2="365.4" y2="88.7" stroke="#F4C414" strokeWidth="2.4" />
                </svg>

                <span className="slice-cobalt slice-cobalt-left anim-cobalt-in" />
                <span className="slice-cobalt slice-cobalt-right anim-cobalt-in" />
              </div>

              {/* Layer 4 (Closest Z): Floating 3D studio badges */}
              <div ref={badgesRef} className="layer-floating-badges" aria-hidden="true">
                <div className="floating-badge-card floating-badge-views">
                  <span className="floating-dot" />
                  <span>98K Views</span>
                </div>
                <div className="floating-badge-card floating-badge-avatar">
                  <img src={PROFILE.avatarIcon} alt="" width="38" height="38" />
                  <span>TikTok · FB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hiddle This Section */}
        {/* Bottom Hero 3-Stat Bar matching design mockup */}
        {/* <div className="hero-stats-bar anim-hero-fade" style={{ '--delay': '440ms' }}>
          {PROFILE.heroStats.map((stat) => (
            <Tilt3DCard
              key={stat.label}
              className="hero-stat-item"
              maxTilt={6}
              liftPx={4}
            >
              <span className="hero-stat-icon" aria-hidden="true">
                <StatIcon type={stat.icon} />
              </span>
              <div className="hero-stat-copy">
                <strong className="hero-stat-value">{stat.value}</strong>
                <span className="hero-stat-label">
                  {stat.label}
                  {stat.sublabel && <small> {stat.sublabel}</small>}
                </span>
              </div>
            </Tilt3DCard>
          ))}
        </div> */}
      </div>
    </section>
  );
}
