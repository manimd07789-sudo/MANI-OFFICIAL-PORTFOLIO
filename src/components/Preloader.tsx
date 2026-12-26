import React, { useEffect, useState } from 'react';
import { BRANDING } from '../data/portfolioData';
import { CrownEmblem } from './BrandIcons';

interface PreloaderProps {
  animationsEnabled: boolean;
  onComplete: () => void;
}

const BOOT_STEPS = [
  'INITIALIZING ROYAL GOLD SHADERS...',
  'CALIBRATING RGB & NEON LIGHTING...',
  'LOADING RIZWAN HAIDER [MANI] DOSSIER...',
  'LUXURY PORTFOLIO SYSTEM READY',
];

export const Preloader: React.FC<PreloaderProps> = ({
  animationsEnabled,
  onComplete,
}) => {
  const [progress, setProgress] = useState(animationsEnabled ? 0 : 100);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!animationsEnabled) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1650; // Crisp cinematic 1.65s reveal
    let raf = 0;

    const update = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        raf = window.requestAnimationFrame(update);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          onComplete();
        }, 420);
      }
    };

    raf = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(raf);
  }, [animationsEnabled, onComplete]);

  const stepIndex = Math.min(
    BOOT_STEPS.length - 1,
    Math.floor((progress / 100) * BOOT_STEPS.length)
  );

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Mani Portfolio"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 transition-all duration-500 ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 38%, rgba(var(--accent-rgb), 0.16), transparent 60%), var(--bg-primary)',
      }}
    >
      {/* Orbital Crest Emblem */}
      <div className="relative flex items-center justify-center w-28 h-28 mb-8">
        <div
          className="absolute inset-0 rounded-full border border-dashed"
          style={{
            borderColor: 'rgba(var(--accent-rgb), 0.55)',
            animation: 'spinSlow 10s linear infinite',
          }}
        />
        <div
          className="absolute inset-2 rounded-full"
          style={{
            padding: '2px',
            background:
              'conic-gradient(from 0deg, transparent, var(--accent-bright), var(--accent), transparent)',
            WebkitMask:
              'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            animation: 'spinReverse 3.2s linear infinite',
          }}
        />
        <div
          className="relative flex items-center justify-center w-20 h-20 rounded-full luxury-glass"
          style={{
            boxShadow: '0 0 38px rgba(var(--accent-rgb), 0.35)',
          }}
        >
          <CrownEmblem className="w-10 h-10 text-[var(--accent-bright)] crown-halo" />
        </div>
      </div>

      {/* Animated Brand Title Reveal */}
      <div className="text-center max-w-md w-full">
        <p className="font-mono-tech text-[11px] tracking-[0.34em] uppercase mb-2 text-[var(--ink-secondary)]">
          ROYAL EDITION • PERSONAL PORTFOLIO
        </p>
        <h1
          className="font-display-luxury text-2xl sm:text-3xl font-bold tracking-wider mb-6 text-metallic-accent cyber-glitch"
          data-text={BRANDING.siteTitle}
        >
          {BRANDING.siteTitle}
        </h1>

        {/* Progress Bar */}
        <div
          className="w-full h-1.5 rounded-full overflow-hidden mb-3"
          style={{
            background: 'rgba(var(--accent-rgb), 0.14)',
            border: '1px solid rgba(var(--accent-rgb), 0.25)',
          }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-75"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-bright))',
              boxShadow: '0 0 16px rgba(var(--accent-rgb), 0.85)',
            }}
          />
        </div>

        {/* Telemetry Readout */}
        <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
          <span className="truncate pr-3">{BOOT_STEPS[stepIndex]}</span>
          <span className="font-semibold text-[var(--accent)]">{progress}%</span>
        </div>

        {/* Accessible Skip Intro Trigger */}
        <button
          type="button"
          onClick={() => {
            setExiting(true);
            onComplete();
          }}
          className="mt-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono-tech text-[11px] tracking-widest uppercase border transition-colors hover:border-[var(--accent)] text-[var(--ink-secondary)]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
};
