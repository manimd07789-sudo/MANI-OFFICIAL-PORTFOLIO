import React, { useEffect, useRef } from 'react';
import { ThemeSettings } from '../data/portfolioData';

interface ParticleCanvasProps {
  settings: ThemeSettings;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  pulseSpeed: number;
  pulseOffset: number;
  hueOffset: number;
}

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r || 212, g || 175, b || 55];
  }
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [212, 175, 55];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ settings }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const settingsRef = useRef<ThemeSettings>(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, active: false };

    const createParticles = (): Particle[] => {
      const isMobile = width < 768;
      const count = isMobile ? 32 : 68;
      const list: Particle[] = [];
      for (let i = 0; i < count; i += 1) {
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.52),
          vy: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.52) - 0.08,
          radius: Math.random() * 2.1 + 0.8,
          alpha: Math.random() * 0.55 + 0.25,
          pulseSpeed: Math.random() * 0.02 + 0.008,
          pulseOffset: Math.random() * Math.PI * 2,
          hueOffset: Math.random() * 360,
        });
      }
      return list;
    };

    let particles = createParticles();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = createParticles();
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    let tick = 0;

    const getPaletteRgb = (
      mode: ThemeSettings['mode'],
      customHex: string,
      p: Particle,
      timeTick: number
    ): [number, number, number] => {
      if (mode === 'rgb') {
        const hue = (timeTick * 0.9 + p.hueOffset) % 360;
        // Convert HSL(hue, 95%, 60%) to RGB quickly
        const c = 0.76;
        const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
        const m = 0.22;
        let r1 = 0;
        let g1 = 0;
        let b1 = 0;
        if (hue < 60) [r1, g1, b1] = [c, x, 0];
        else if (hue < 120) [r1, g1, b1] = [x, c, 0];
        else if (hue < 180) [r1, g1, b1] = [0, c, x];
        else if (hue < 240) [r1, g1, b1] = [0, x, c];
        else if (hue < 300) [r1, g1, b1] = [x, 0, c];
        else [r1, g1, b1] = [c, 0, x];
        return [
          Math.round((r1 + m) * 255),
          Math.round((g1 + m) * 255),
          Math.round((b1 + m) * 255),
        ];
      }
      if (mode === 'cyber') {
        return p.hueOffset > 180 ? [0, 240, 255] : [255, 42, 133];
      }
      if (mode === 'light') {
        return [166, 120, 14];
      }
      if (mode === 'dark') {
        return p.hueOffset > 220 ? [226, 194, 117] : [148, 163, 184];
      }
      if (mode === 'custom') {
        return hexToRgbTuple(customHex);
      }
      // Default: Gold Premium
      return p.hueOffset > 240 ? [255, 238, 170] : [212, 175, 55];
    };

    const render = () => {
      const current = settingsRef.current;
      ctx.clearRect(0, 0, width, height);

      if (!current.animationsEnabled) {
        // Draw calm static stardust when animations are disabled
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const [r, g, b] = getPaletteRgb(
            current.mode,
            current.customAccent,
            p,
            0
          );
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${
            p.alpha * 0.45 * current.glowIntensity
          })`;
          ctx.fill();
        }
        return;
      }

      tick += 1;
      const linkDist = width < 768 ? 95 : 135;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Subtle pointer attraction
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            p.x += (dx / dist) * 0.35;
            p.y += (dy / dist) * 0.35;
          }
        }

        const pulse =
          0.65 + 0.35 * Math.sin(tick * p.pulseSpeed + p.pulseOffset);
        const [r, g, b] = getPaletteRgb(
          current.mode,
          current.customAccent,
          p,
          tick
        );
        const alpha = Math.min(
          0.95,
          p.alpha * pulse * Math.max(0.35, current.glowIntensity)
        );

        // Glow halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.16})`;
        ctx.fill();

        // Core sparkle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha =
              (1 - dist / linkDist) *
              0.16 *
              Math.max(0.3, current.glowIntensity);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [settings.animationsEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
