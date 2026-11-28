import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_META } from '../data/siteData';

/**
 * Elegant, brief opening curtain that reveals the homepage smoothly.
 */
export default function PageLoader({ onComplete }) {
  const loaderRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = loaderRef.current;
    if (!el) return;

    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onComplete?.(),
    });

    tl.to(el.querySelector('.loader-content'), {
      opacity: 1,
      y: 0,
      duration: 0.45,
      ease: 'power3.out',
    }).to(
      el,
      {
        yPercent: -100,
        duration: 0.75,
        ease: 'power4.inOut',
        delay: 0.35,
      }
    );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="page-loader" aria-hidden="true">
      <div
        className="loader-content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          opacity: 0,
          transform: 'translateY(12px)',
        }}
      >
        <div className="loader-ring" />
        <div style={{ textAlign: 'center' }}>
          <p
            className="font-serif"
            style={{ fontSize: '1.75rem', fontWeight: 600, letterSpacing: '0.02em' }}
          >
            {SITE_META.brandName}
          </p>
          <p
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--lavender)',
              marginTop: '4px',
            }}
          >
            {SITE_META.roleTitle}
          </p>
        </div>
      </div>
    </div>
  );
}
