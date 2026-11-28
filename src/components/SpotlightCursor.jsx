import { useEffect } from 'react';

/**
 * Updates CSS custom properties (--mx, --my) to power the mouse-following
 * ambient spotlight without triggering React re-renders.
 */
export default function SpotlightCursor() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return <div className="spotlight-layer" aria-hidden="true" />;
}
