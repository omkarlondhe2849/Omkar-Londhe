import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WireframeTerrain } from './components/WireframeTerrain';
import { Overlay } from './components/ui/Overlay';
import { lenisRef, prefersReducedMotion } from './utils/lenisStore';

export default function App() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    // Honor initial URL hash on load
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        requestAnimationFrame(() => lenis.scrollTo(target, { immediate: true }));
      }
    }

    return () => {
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container">
        <ErrorBoundary fallback={<div className="terrain-fallback" aria-hidden="true" />}>
          <WireframeTerrain />
        </ErrorBoundary>
        <Overlay />
      </div>
    </MotionConfig>
  );
}
