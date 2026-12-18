import React, { useEffect, useRef } from 'react';

const MOTION_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

// The portrait listens across the hero. Cards use the same node for input and tilt.
export function usePointerTilt(surfaceRef, targetRef, { maxTilt, liftPx = 0, glareRef }) {
  useEffect(() => {
    const surface = surfaceRef.current;
    const target = targetRef.current;
    const glare = glareRef?.current;
    const projection = surface === target ? 'perspective(1100px)' : '';
    const motion = window.matchMedia(MOTION_QUERY);
    let frame = 0;
    let clientX;
    let clientY;

    const draw = () => {
      frame = 0;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(-1, Math.min(1, 2 * (clientX - bounds.left) / bounds.width - 1));
      const y = Math.max(-1, Math.min(1, 2 * (clientY - bounds.top) / bounds.height - 1));
      target.style.transform = `${projection} rotateX(${-y * maxTilt}deg) rotateY(${x * maxTilt}deg) translateY(${-liftPx}px)`;
      if (glare) {
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${50 + x * 50}% ${50 + y * 50}%, rgb(255 255 255 / 28%), transparent 70%)`;
      }
    };

    const move = (event) => {
      if (event.pointerType === 'touch') return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target.style.transform = '';
      if (glare) glare.style.opacity = '0';
    };

    const detach = () => {
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerleave', reset);
      surface.removeEventListener('pointercancel', reset);
      reset();
    };

    const sync = () => {
      if (!motion.matches) return detach();
      surface.addEventListener('pointermove', move);
      surface.addEventListener('pointerleave', reset);
      surface.addEventListener('pointercancel', reset);
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      motion.removeEventListener('change', sync);
      detach();
    };
  }, [surfaceRef, targetRef, maxTilt, liftPx, glareRef]);
}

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
  usePointerTilt(cardRef, cardRef, {
    maxTilt: Math.min(maxTilt, 4),
    liftPx: Math.min(liftPx, 4),
    glareRef: glare ? glareRef : null,
  });

  return (
    <div
      ref={cardRef}
      className={`tilt-3d-card ${className}`.trim()}
      style={style}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      aria-label={ariaLabel}
    >
      {children}
      {glare && <span ref={glareRef} className="tilt-3d-glare" aria-hidden="true" />}
    </div>
  );
}
