import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/lenisStore';

/**
 * Purely decorative ambient pointer halo for desktop (pointer: fine) devices.
 * - Never hides the native OS cursor
 * - Always pointer-events: none (never blocks clicks)
 * - Isolated from Overlay state (zero React re-renders)
 */
export const MagneticHalo = () => {
  const haloRef = useRef(null);

  useEffect(() => {
    const el = haloRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia?.('(pointer: fine)').matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let active = false;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      el.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0)`;

      if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.5) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return <div ref={haloRef} className="pointer-halo" aria-hidden="true" />;
};
