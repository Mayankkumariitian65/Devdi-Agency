import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../hooks/useMotionPreference';

// Text animation: ~0.3s delay, ~0.8s duration, initial scale 0.92 -> 1, directional reveal
export function TextReveal({
  children,
  direction = 'up',
  delay = 0.3,
  reversible = false,
  className = '',
}) {
  const { prefersReducedMotion } = useMotionPreference();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offsets = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: -32, y: 0 },
    right: { x: 32, y: 0 },
  };
  const offset = offsets[direction] || offsets.up;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, ...offset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: !reversible, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Image animation: begins after associated text (~0.5s delay), ~0.8s duration, scale 0.90 -> 1 + clip-path
export function ImageReveal({
  children,
  direction = 'none',
  delay = 0.5,
  reversible = false,
  className = '',
}) {
  const { prefersReducedMotion } = useMotionPreference();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const xShift = direction === 'left' ? -28 : direction === 'right' ? 28 : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
        x: xShift,
        clipPath: 'inset(8% 0% 8% 0% round 24px)',
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        x: 0,
        clipPath: 'inset(0% 0% 0% 0% round 24px)',
      }}
      viewport={{ once: !reversible, amount: 0.16 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Card & panel entrance: opacity 0 -> 1, scale 0.90 -> 1 over ~0.8s with upward depth motion
export function RevealCard({
  children,
  delay = 0,
  reversible = false,
  animateImmediately = false,
  className = '',
}) {
  const { prefersReducedMotion } = useMotionPreference();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (animateImmediately) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 26 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: !reversible, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Pointer-responsive 3D Tilt Card with scroll entrance (~0.8s, 0.90->1),
// smooth perspective tilt, scale ~1.03, animated border gradient, and spotlight glow.
export function TiltCard({
  children,
  delay = 0,
  reversible = false,
  animateImmediately = false,
  maxTilt = 6,
  hoverScale = 1.03,
  glowColor = 'rgba(139, 25, 255, 0.24)',
  className = '',
  innerClassName = '',
}) {
  const cardRef = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1, px: 50, py: 50, active: false });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number((-(ny - 0.5) * maxTilt * 2).toFixed(2)),
      ry: Number(((nx - 0.5) * maxTilt * 2).toFixed(2)),
      scale: hoverScale,
      px: Number((nx * 100).toFixed(1)),
      py: Number((ny * 100).toFixed(1)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, scale: 1, active: false }));
  };

  return (
    <RevealCard
      delay={delay}
      reversible={reversible}
      animateImmediately={animateImmediately}
      className={className}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale}) translateY(${tilt.active ? '-4px' : '0px'})`,
          transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease',
        }}
        className={`devdi-tilt-surface h-full w-full ${innerClassName}`}
      >
        {/* Dynamic pointer spotlight in purple/blue brand lighting */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(circle 240px at ${tilt.px}% ${tilt.py}%, ${glowColor}, transparent 72%)`,
            }}
          />
        )}
        {children}
      </div>
    </RevealCard>
  );
}

export const SectionReveal = RevealCard;
