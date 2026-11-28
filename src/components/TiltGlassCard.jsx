import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Premium Cinematic 3D Tilt Card Component.
 * - Real-time 3D perspective tilt based on mouse position
 * - Smooth spring-based physics (damping: 22, stiffness: 240)
 * - Mouse-following radial spotlight reflection
 * - Dynamic depth shadows & animated cyan / royal-blue glow borders
 * - Touch-friendly fallback for mobile
 * - Respects prefers-reduced-motion
 * - Strict rule: Preserves existing layout, dimensions, colors & content!
 */
export default function TiltGlassCard({
  children,
  className = '',
  maxTilt = 7,
  dark = false,
  ...props
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const [isTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return false;
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (e) => setReducedMotion(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // Normalized mouse coordinates: -0.5 to 0.5
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spotlight position in percentages (0% to 100%)
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  // Smooth physics-based spring interpolation
  const springConfig = { damping: 22, stiffness: 240, mass: 0.6 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // 3D rotation values
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // Spotlight radial gradient background string at top level
  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(69, 201, 255, 0.16) 0%, rgba(7, 89, 216, 0.06) 40%, transparent 70%)`
  );

  const handleMouseMove = useCallback((e) => {
    if (reducedMotion || isTouchDevice) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    spotX.set(x * 100);
    spotY.set(y * 100);
  }, [reducedMotion, isTouchDevice, mouseX, mouseY, spotX, spotY]);

  const handleMouseEnter = useCallback(() => {
    if (!isTouchDevice) setIsHovered(true);
  }, [isTouchDevice]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const surfaceClass = dark ? 'glass-surface-dark' : 'glass-surface';

  return (
    <div className="tilt-wrapper" style={{ perspective: 1200 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: reducedMotion || isTouchDevice ? 0 : rotateX,
          rotateY: reducedMotion || isTouchDevice ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={
          reducedMotion || isTouchDevice
            ? {}
            : {
                y: -6,
                transition: { type: 'spring', damping: 20, stiffness: 300 },
              }
        }
        className={`tilt-card reflective-border premium-3d-card ${surfaceClass} ${className}`}
        {...props}
      >
        {/* Dynamic Mouse-Following Radial Spotlight Reflection */}
        {!reducedMotion && !isTouchDevice && (
          <motion.div
            className="card-spotlight-layer"
            style={{
              opacity: isHovered ? 1 : 0,
              background: spotlightBg,
            }}
            aria-hidden="true"
          />
        )}

        {/* Animated Glow Border Accent */}
        <div className="card-glow-border" aria-hidden="true" />

        {/* Diagonal Specular Shine Sweep */}
        <div className="card-shine-sweep" aria-hidden="true" />

        {/* Card Content with 3D Depth Layering */}
        <div style={{ position: 'relative', zIndex: 2, height: '100%' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
