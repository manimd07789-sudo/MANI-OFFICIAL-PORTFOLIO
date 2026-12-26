import React, { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  enabled: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled }) => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!enabled || !isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${
          mouseY - 4
        }px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setIsHoveringInteractive(interactive);
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        const sizeOffset = isHoveringInteractive ? 24 : 16;
        ringRef.current.style.transform = `translate3d(${
          ringX - sizeOffset
        }px, ${ringY - sizeOffset}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, isFinePointer, isHoveringInteractive]);

  if (!enabled || !isFinePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[95] w-2 h-2 rounded-full pointer-events-none"
        style={{
          backgroundColor: 'var(--accent-bright)',
          boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.95)',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[94] rounded-full pointer-events-none transition-[width,height,border-color,background-color] duration-200 ${
          isHoveringInteractive ? 'w-12 h-12' : 'w-8 h-8'
        }`}
        style={{
          border: '1px solid rgba(var(--accent-rgb), 0.65)',
          backgroundColor: isHoveringInteractive
            ? 'rgba(var(--accent-rgb), 0.10)'
            : 'transparent',
          boxShadow: isHoveringInteractive
            ? '0 0 22px rgba(var(--accent-rgb), 0.35)'
            : 'none',
        }}
      />
    </>
  );
};
