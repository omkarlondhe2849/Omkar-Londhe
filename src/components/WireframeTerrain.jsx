import { useEffect, useRef } from 'react';
import { getTerrainHeight } from '../utils/terrainMath';
import { prefersReducedMotion } from '../utils/lenisStore';

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

/**
 * Ultra-lightweight Canvas 2D perspective wireframe landscape.
 * - ~3 KB vs ~880 KB for Three.js + R3F + Drei
 * - Anti-aliased lines with smooth distance fog fading into #f8fafc
 * - Zero idle CPU/GPU: pauses when hidden or settled, static frame on reduced-motion
 */
export const WireframeTerrain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = prefersReducedMotion();
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches ?? false;

    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      maxScroll: 0,
      targetProgress: 0,
      currentProgress: 0,
      targetPx: 0,
      targetPy: 0,
      currentPx: 0,
      currentPy: 0,
      rafId: 0,
      active: true,
    };

    const COLS = 28;
    const ROWS = 26;
    const WORLD_WIDTH = 220;
    const WORLD_DEPTH = 280;
    const GRID_STEP_Z = WORLD_DEPTH / ROWS;
    const FOV = 390;

    // Reusable projected grid buffers to avoid per-frame allocations
    const stride = COLS + 1;
    const count = (ROWS + 1) * stride;
    const projX = new Float32Array(count);
    const projY = new Float32Array(count);
    const projZ = new Float32Array(count);
    const projValid = new Uint8Array(count);

    const measure = () => {
      state.width = window.innerWidth;
      state.height = window.innerHeight;
      state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      state.maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      state.targetProgress = state.maxScroll > 0 ? clamp(window.scrollY / state.maxScroll, 0, 1) : 0;
    };

    const draw = () => {
      const { width, height, dpr, currentProgress, currentPx, currentPy } = state;
      if (!width || !height) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Soft ambient horizon sky wash matching #f8fafc base
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#f8fafc');
      bgGrad.addColorStop(0.55, '#f1f5f9');
      bgGrad.addColorStop(1, '#e8f1fb');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Scale FOV gently with viewport width so density looks balanced on mobile & ultrawide
      const fovScale = Math.max(0.68, Math.min(1.35, width / 1100));
      const fov = FOV * fovScale;
      const centerX = width * 0.5;
      const horizonY = height * 0.34;

      // Camera flies smoothly over terrain as user scrolls
      const camZ = -currentProgress * 180;
      const camX = Math.sin(currentProgress * Math.PI * 2) * 14 + currentPx * 10;
      const camY = getTerrainHeight(camX, camZ) + 18 + currentPy * 4;

      // Snap grid start in world Z so lines flow seamlessly without popping
      const startZ = Math.floor(camZ / GRID_STEP_Z) * GRID_STEP_Z - GRID_STEP_Z;

      for (let r = 0; r <= ROWS; r++) {
        const worldZ = startZ - r * GRID_STEP_Z;
        const relZ = camZ - worldZ;
        const rowOffset = r * stride;

        if (relZ <= 1.5 || relZ > WORLD_DEPTH) {
          for (let c = 0; c <= COLS; c++) projValid[rowOffset + c] = 0;
          continue;
        }

        const invZ = fov / relZ;
        for (let c = 0; c <= COLS; c++) {
          const idx = rowOffset + c;
          const worldX = (c / COLS - 0.5) * WORLD_WIDTH;
          const worldY = getTerrainHeight(worldX, worldZ);

          projX[idx] = centerX + (worldX - camX) * invZ;
          projY[idx] = horizonY - (worldY - camY) * invZ;
          projZ[idx] = relZ;
          projValid[idx] = 1;
        }
      }

      ctx.lineWidth = 1;

      // Draw horizontal (ridge) lines per depth band with smooth fog alpha
      for (let r = 0; r <= ROWS; r++) {
        const rowOffset = r * stride;
        const relZ = projZ[rowOffset];
        if (!projValid[rowOffset]) continue;

        const fog = clamp(1 - relZ / WORLD_DEPTH, 0, 1);
        const nearFade = clamp((relZ - 2) / 28, 0, 1);
        const alpha = fog * fog * nearFade * 0.34;
        if (alpha < 0.01) continue;

        ctx.strokeStyle = `rgba(100, 116, 139, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        let started = false;
        for (let c = 0; c <= COLS; c++) {
          const idx = rowOffset + c;
          const x = projX[idx];
          const y = projY[idx];
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Draw longitudinal (perspective) lines batched in a subtle accent gradient
      const lineGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      lineGrad.addColorStop(0, 'rgba(14, 165, 233, 0.01)');
      lineGrad.addColorStop(0.45, 'rgba(100, 116, 139, 0.16)');
      lineGrad.addColorStop(1, 'rgba(100, 116, 139, 0.24)');
      ctx.strokeStyle = lineGrad;

      ctx.beginPath();
      for (let c = 0; c <= COLS; c++) {
        let started = false;
        for (let r = 0; r <= ROWS; r++) {
          const idx = r * stride + c;
          if (!projValid[idx]) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(projX[idx], projY[idx]);
            started = true;
          } else {
            ctx.lineTo(projX[idx], projY[idx]);
          }
        }
      }
      ctx.stroke();
    };

    const tick = () => {
      state.rafId = 0;
      if (!state.active || document.hidden) return;

      const lerp = reducedMotion ? 1 : 0.12;
      state.currentProgress += (state.targetProgress - state.currentProgress) * lerp;
      state.currentPx += (state.targetPx - state.currentPx) * lerp;
      state.currentPy += (state.targetPy - state.currentPy) * lerp;

      draw();

      const remaining =
        Math.abs(state.targetProgress - state.currentProgress) +
        Math.abs(state.targetPx - state.currentPx) +
        Math.abs(state.targetPy - state.currentPy);

      if (remaining > 0.0008) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.currentProgress = state.targetProgress;
        state.currentPx = state.targetPx;
        state.currentPy = state.targetPy;
        draw();
      }
    };

    const scheduleFrame = () => {
      if (!state.active || document.hidden || state.rafId) return;
      state.rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      state.targetProgress = state.maxScroll > 0 ? clamp(window.scrollY / state.maxScroll, 0, 1) : 0;
      if (reducedMotion) {
        state.currentProgress = state.targetProgress;
        draw();
      } else {
        scheduleFrame();
      }
    };

    const onPointerMove = (e) => {
      if (!state.width || !state.height) return;
      state.targetPx = (e.clientX / state.width - 0.5) * 2;
      state.targetPy = (e.clientY / state.height - 0.5) * -2;
      scheduleFrame();
    };

    const onResize = () => {
      measure();
      draw();
    };

    const onVisibilityChange = () => {
      if (!document.hidden) scheduleFrame();
    };

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          state.maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          state.targetProgress = state.maxScroll > 0 ? clamp(window.scrollY / state.maxScroll, 0, 1) : 0;
          scheduleFrame();
        })
      : null;

    measure();
    state.currentProgress = state.targetProgress;
    draw();

    if (ro) ro.observe(document.documentElement);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (isFinePointer && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      state.active = false;
      if (state.rafId) cancelAnimationFrame(state.rafId);
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (isFinePointer && !reducedMotion) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="terrain-bg"
      aria-hidden="true"
    />
  );
};
