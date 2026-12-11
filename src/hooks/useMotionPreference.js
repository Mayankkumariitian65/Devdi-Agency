import { useEffect, useState } from 'react';

export function useMotionPreference() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isLowPowerDevice, setIsLowPowerDevice] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isSmallScreen = window.innerWidth < 768;
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    return Boolean(isSmallScreen || lowCores);
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onResize = () => {
      setIsLowPowerDevice(
        window.innerWidth < 768 ||
          Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
      );
    };
    window.addEventListener('resize', onResize);

    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { prefersReducedMotion, isLowPowerDevice };
}
