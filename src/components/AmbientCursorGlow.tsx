import { useEffect, useRef } from 'react';

/**
 * AmbientCursorGlow
 * -----------------
 * Zero-rerender ambient pointer spotlight using direct DOM updates + rAF.
 */
export function AmbientCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(16, 185, 129, 0.06), transparent 70%)`;
      });
    };

    const handleLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
    />
  );
}
