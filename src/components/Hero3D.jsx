import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';

const PERSPECTIVE_PX = 1100;
const ARC_Z = -36;
const PORTRAIT_Z = 0;
const COLLAGE_Z = 42;
const MAX_TILT_DEG = 2.5;

/**
 * Compensate CSS perspective projection scaling so non-zero translateZ layers
 * align pixel-for-pixel with the z = 0 portrait layer at rest.
 */
function restingScaleForZ(z) {
  return (PERSPECTIVE_PX - z) / PERSPECTIVE_PX;
}

export default function Hero3D() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const arcRef = useRef(null);
  const portraitRef = useRef(null);
  const collageRef = useRef(null);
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
    const arcEl = arcRef.current;
    const portraitEl = portraitRef.current;
    const collageEl = collageRef.current;

    if (!stageEl || !arcEl || !portraitEl || !collageEl) {
      return undefined;
    }

    const applyTransforms = (nx, ny) => {
      const rotateY = nx * MAX_TILT_DEG;
      const rotateX = -ny * MAX_TILT_DEG;

      stageEl.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg)`;

      // Three depth layers shifting ~2px, ~5px, and ~10px respectively on pointer movement
      arcEl.style.transform = `translate3d(${(nx * 2).toFixed(2)}px, ${(ny * 2).toFixed(2)}px, ${ARC_Z}px) scale(${restingScaleForZ(ARC_Z).toFixed(5)})`;
      portraitEl.style.transform = `translate3d(${(nx * 5).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, ${PORTRAIT_Z}px)`;
      collageEl.style.transform = `translate3d(${(nx * 10).toFixed(2)}px, ${(ny * 10).toFixed(2)}px, ${COLLAGE_Z}px) scale(${restingScaleForZ(COLLAGE_Z).toFixed(5)})`;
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

      if (
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001
      ) {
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
    <section
      id="top"
      ref={heroRef}
      className="hero-section"
      aria-label="Hero introduction"
    >
      <div className="container hero-grid">
        {/* Left: Still condensed typography, role/location, and explore link */}
        <div className="hero-copy">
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
          <div className="hero-meta anim-hero-fade" style={{ '--delay': '280ms' }}>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-location">{PROFILE.location}</p>
          </div>
          <a
            href="#experience"
            className="hero-explore-link anim-hero-fade"
            style={{ '--delay': '370ms' }}
          >
            Explore my work <span className="explore-arrow" aria-hidden="true">↓</span>
          </a>
        </div>

        {/* Right of center: 3-layer CSS perspective portrait */}
        <div className="hero-visual-wrap anim-hero-stage">
          <div ref={stageRef} className="portrait-3d-stage">
            {/* Layer 1 (Back): Large gold mirror rim arc behind her shoulder */}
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
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="gold-arc-path"
                />
              </svg>
            </div>

            {/* Layer 2 (Middle): Full color mirror selfie cutout */}
            <div ref={portraitRef} className="layer-portrait">
              <img
                src="/images/hero-selfie.png"
                alt="Sy Rackdy taking a mirror selfie wearing round glasses and holding a gold smartphone"
                width="435"
                height="595"
                className="portrait-img anim-portrait-in"
                decoding="async"
                fetchPriority="high"
              />
            </div>

            {/* Layer 3 (Front): Narrow grayscale slice across her glasses, edged in yellow + cobalt-blue ends */}
            <div ref={collageRef} className="layer-collage" aria-hidden="true">
              <div className="glasses-slice-clip anim-slice-in">
                <img
                  src="/images/hero-selfie.png"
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
                {/* Yellow top and bottom edges framing the grayscale glasses slice */}
                <line
                  x1="78.3"
                  y1="155.9"
                  x2="365.4"
                  y2="55.9"
                  stroke="#F4C414"
                  strokeWidth="2.4"
                />
                <line
                  x1="78.3"
                  y1="188.6"
                  x2="365.4"
                  y2="88.7"
                  stroke="#F4C414"
                  strokeWidth="2.4"
                />
              </svg>

              {/* Small cobalt-blue fragment at either end of the diagonal slice */}
              <span className="slice-cobalt slice-cobalt-left anim-cobalt-in" />
              <span className="slice-cobalt slice-cobalt-right anim-cobalt-in" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
