import React, { useEffect, useRef, useState } from 'react';

/**
 * Hardware-accelerated 3D tilt wrapper for interactive cards and media frames.
 * Tracks cursor offset relative to card center for smooth perspective tilt + specular glare.
 */
export default function Tilt3DCard({
  children,
  className = '',
  style,
  maxTilt = 8,
  liftPx = 6,
  glare = true,
  onClick,
  role,
  tabIndex,
  onKeyDown,
  'aria-label': ariaLabel,
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanTilt(hoverQuery.matches && !reducedQuery.matches);
    sync();
    hoverQuery.addEventListener('change', sync);
    reducedQuery.addEventListener('change', sync);
    return () => {
      hoverQuery.removeEventListener('change', sync);
      reducedQuery.removeEventListener('change', sync);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;

    const rotateY = (nx * maxTilt).toFixed(2);
    const rotateX = (-ny * maxTilt).toFixed(2);

    cardRef.current.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -${liftPx}px, 12px)`;

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)`;
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-3d-card ${className}`.trim()}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      aria-label={ariaLabel}
    >
      {/* {children} */}
      {glare && <span ref={glareRef} className="tilt-3d-glare" aria-hidden="true" />}
    </div>
  );
}
