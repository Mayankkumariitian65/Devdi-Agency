import { motion, useScroll, useSpring } from 'framer-motion';
import { useMotionPreference } from '../hooks/useMotionPreference';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useMotionPreference();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="devdi-gradient-bg fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
    />
  );
}
