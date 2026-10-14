import React, { Suspense, useState, useRef, useEffect } from 'react';
export const lenisRef = { current: null };
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';

import { CameraRig } from './components/CameraRig';
import { EnvironmentScene } from './components/Environment';
import { CloudLandscape } from './components/zones/CloudLandscape';
import { Overlay } from './components/ui/Overlay';

// Bridge native DOM scroll to R3F using a simple, crash-proof event listener
const ScrollBridge = ({ scrollProgressRef, scrollVelocityRef }) => {
  useEffect(() => {
    let lastScroll = window.scrollY;
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    const handleResize = () => {
      maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    };
    
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      scrollProgressRef.current = maxScroll > 0 ? currentScroll / maxScroll : 0;
      
      const velocity = currentScroll - lastScroll;
      if (scrollVelocityRef) {
        scrollVelocityRef.current = velocity;
      }
      lastScroll = currentScroll;
    };
    
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollProgressRef, scrollVelocityRef]);
  
  return null;
};

import Lenis from 'lenis';

export default function App() {
  const [dpr, setDpr] = useState(1.5);
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  return (
    <main className="app-container">
      {/* Fixed 3D Canvas Background */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
        <Canvas
          camera={{ position: [0, 4, 30], fov: 60 }}
          dpr={dpr}
          performance={{ min: 0.5 }}
          gl={{ antialias: false, powerPreference: "high-performance", alpha: false }} 
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
          <color attach="background" args={['#f8fafc']} />
          <Suspense fallback={null}>
            <ScrollBridge scrollProgressRef={scrollProgressRef} scrollVelocityRef={scrollVelocityRef} />
            <CameraRig scrollProgressRef={scrollProgressRef} />
            <EnvironmentScene scrollVelocityRef={scrollVelocityRef} />
            
            {/* Unified Massive Landscape */}
            <CloudLandscape />
          </Suspense>
        </Canvas>
      </div>

      {/* Naturally Scrolling HTML Layer — sits above the canvas */}
      <Overlay />
    </main>
  );
}
