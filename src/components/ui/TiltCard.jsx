import React, { useRef } from 'react';

export function TiltCard({
  children,
  maxTilt = 4,
  className = '',
  ...props
}) {
  const cardRef = useRef(null);
  const canTiltRef = useRef(null);

  const checkCanTilt = () => {
    if (canTiltRef.current !== null) return canTiltRef.current;
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canTiltRef.current = finePointer && !reducedMotion;
    return canTiltRef.current;
  };

  const handleMouseMove = (e) => {
    if (!checkCanTilt()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
