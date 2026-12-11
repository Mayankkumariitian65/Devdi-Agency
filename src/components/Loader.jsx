import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useMotionPreference } from '../hooks/useMotionPreference';

const SESSION_KEY = 'devdi_welcome_seen';

const introStars = [
  { id: 's1', top: '14%', left: '16%', size: 3, delay: 0.05 },
  { id: 's2', top: '22%', left: '78%', size: 2, delay: 0.12 },
  { id: 's3', top: '34%', left: '26%', size: 2, delay: 0.18 },
  { id: 's4', top: '28%', left: '62%', size: 3, delay: 0.08 },
  { id: 's5', top: '68%', left: '18%', size: 2, delay: 0.2 },
  { id: 's6', top: '74%', left: '80%', size: 3, delay: 0.1 },
  { id: 's7', top: '82%', left: '42%', size: 2, delay: 0.24 },
  { id: 's8', top: '18%', left: '46%', size: 2, delay: 0.15 },
  { id: 's9', top: '58%', left: '86%', size: 2, delay: 0.22 },
  { id: 's10', top: '52%', left: '10%', size: 3, delay: 0.14 },
  { id: 's11', top: '86%', left: '66%', size: 2, delay: 0.26 },
  { id: 's12', top: '42%', left: '88%', size: 2, delay: 0.17 },
];

// Cinematic Welcome Intro (~1.5s, shown once per browsing session via sessionStorage)
export default function Loader({ onReady }) {
  const { prefersReducedMotion } = useMotionPreference();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
    onReady?.();
  };

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReducedMotion) {
      dismiss();
      return undefined;
    }

    const timer = setTimeout(dismiss, 1550);
    return () => clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="devdi-welcome-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to DEVdi"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3 } }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050414] px-6 text-center"
        >
          {/* Ambient Purple-Blue Lighting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute left-1/3 top-1/3 h-80 w-80 rounded-full bg-[#8B19FF]/24 blur-3xl"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="pointer-events-none absolute bottom-1/3 right-1/3 h-80 w-80 rounded-full bg-[#35B8FF]/20 blur-3xl"
            aria-hidden="true"
          />

          {/* Animated Stars & Floating Particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {introStars.map((star, idx) => (
              <motion.span
                key={star.id}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.9, 0.45], scale: [0.6, 1.15, 1] }}
                transition={{ duration: 1.1, delay: star.delay, ease: 'easeOut' }}
                className="absolute rounded-full"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: idx % 2 === 0 ? '#35B8FF' : '#8B19FF',
                  boxShadow:
                    idx % 2 === 0
                      ? '0 0 10px rgba(53, 184, 255, 0.9)'
                      : '0 0 10px rgba(139, 25, 255, 0.9)',
                }}
              />
            ))}
          </div>

          {/* Accessible Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-6 top-6 z-20 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-[#09071A]/85 px-4 py-1.5 text-xs font-medium text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white cursor-pointer"
          >
            <span>Skip Intro</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Official DEVdi Logo & Directional Typography Sequence */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Step 2: Official logo enters from smaller scale (~0.8s) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.65, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <BrandLogo size="xl" />
            </motion.div>

            {/* Step 3: Heading enters from right toward center (~0.8s) */}
            <motion.h2
              initial={{ opacity: 0, x: 64 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-2xl font-bold tracking-wider text-white sm:text-4xl"
            >
              WELCOME TO <span className="devdi-gradient-text">DEVdi</span>
            </motion.h2>

            {/* Step 4: Supporting text enters from left (~0.8s) */}
            <motion.p
              initial={{ opacity: 0, x: -64 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 text-sm text-[#B9B5CC] sm:text-base"
            >
              Where Ideas Become Digital Experiences.
            </motion.p>

            {/* Step 5: Tagline rises from below (~0.8s) */}
            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-mono-code text-xs font-semibold tracking-[0.26em] text-[#35B8FF]"
            >
              BUILD • CREATE • GROW
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
