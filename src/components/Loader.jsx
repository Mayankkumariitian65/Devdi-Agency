import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useMotionPreference } from '../hooks/useMotionPreference';

const SESSION_KEY = 'devdi_welcome_seen';
const BRAND_LETTERS = ['D', 'E', 'V', 'd', 'i', ' ', 'A', 'G', 'E', 'N', 'C', 'Y'];

const introStars = [
  { id: 's1', top: '10%', left: '12%', size: 3, delay: 0.05 },
  { id: 's2', top: '18%', left: '82%', size: 2, delay: 0.1 },
  { id: 's3', top: '30%', left: '24%', size: 2.5, delay: 0.14 },
  { id: 's4', top: '22%', left: '62%', size: 3, delay: 0.08 },
  { id: 's5', top: '68%', left: '14%', size: 2.5, delay: 0.18 },
  { id: 's6', top: '74%', left: '84%', size: 3, delay: 0.12 },
  { id: 's7', top: '86%', left: '38%', size: 2, delay: 0.22 },
  { id: 's8', top: '14%', left: '46%', size: 2, delay: 0.15 },
  { id: 's9', top: '58%', left: '88%', size: 2.5, delay: 0.2 },
  { id: 's10', top: '50%', left: '8%', size: 3, delay: 0.12 },
  { id: 's11', top: '84%', left: '68%', size: 2, delay: 0.25 },
  { id: 's12', top: '40%', left: '90%', size: 2, delay: 0.17 },
  { id: 's13', top: '76%', left: '26%', size: 3, delay: 0.19 },
  { id: 's14', top: '44%', left: '18%', size: 2, delay: 0.16 },
];

function shouldPlayIntroOnMount() {
  try {
    const navEntry =
      typeof performance !== 'undefined' ? performance.getEntriesByType?.('navigation')?.[0] : null;
    if (navEntry?.type === 'reload') {
      sessionStorage.removeItem(SESSION_KEY);
      return true;
    }
    return sessionStorage.getItem(SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
}

// Full-Screen Cinematic DEVdi Agency Welcome Experience (~3.4s display / ~3s hold)
export default function Loader({ onReady }) {
  const { prefersReducedMotion } = useMotionPreference();
  const [visible, setVisible] = useState(shouldPlayIntroOnMount);
  const timerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
    onReady?.();
  }, [onReady]);

  // Prevent scroll behind full-screen intro while active
  useEffect(() => {
    if (!visible) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReducedMotion) {
      dismiss();
      return undefined;
    }

    // Sequence completes smoothly around 1.1s and holds visibly until 3.4s before fading out
    timerRef.current = window.setTimeout(dismiss, 3400);
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [visible, prefersReducedMotion, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="devdi-welcome-intro-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to DEVdi Agency"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35 } }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[#050414] px-6 text-center"
        >
          {/* Full-screen Purple & Neon Blue Ambient Lighting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="pointer-events-none absolute left-[18%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#8B19FF]/24 blur-[130px]"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
            className="pointer-events-none absolute bottom-[18%] right-[18%] h-[420px] w-[420px] rounded-full bg-[#35B8FF]/18 blur-[130px]"
            aria-hidden="true"
          />

          {/* Subtle Animated Stars & Particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {introStars.map((star, idx) => (
              <motion.span
                key={star.id}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{
                  opacity: [0, 0.95, 0.55],
                  scale: [0.5, 1.2, 1],
                  y: [0, idx % 2 === 0 ? -8 : 8, 0],
                }}
                transition={{ duration: 2.8, delay: star.delay, ease: 'easeInOut' }}
                className="absolute rounded-full"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: idx % 2 === 0 ? '#35B8FF' : '#8B19FF',
                  boxShadow:
                    idx % 2 === 0
                      ? '0 0 12px rgba(53, 184, 255, 0.95)'
                      : '0 0 12px rgba(139, 25, 255, 0.95)',
                }}
              />
            ))}
          </div>

          {/* Accessible Skip Intro Control */}
          <button
            type="button"
            onClick={dismiss}
            aria-label="Skip welcome intro"
            className="fixed right-5 top-5 z-20 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-[#09071A]/85 px-4 py-1.5 text-xs font-medium text-[#B9B5CC] backdrop-blur-md transition-all hover:scale-105 hover:border-[#35B8FF] hover:text-white cursor-pointer sm:right-8 sm:top-8"
          >
            <span>Skip Intro</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Center-Aligned Glassmorphic Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="devdi-glass relative z-10 flex w-full max-w-3xl flex-col items-center rounded-3xl border border-white/15 bg-[#09071A]/55 px-6 py-12 shadow-[0_32px_90px_-20px_rgba(139,25,255,0.45)] backdrop-blur-xl sm:px-12 sm:py-16"
          >
            {/* Step 3: Official DEVdi Logo Scale & Fade Entrance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.68, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#8B19FF]/30 to-[#35B8FF]/25 blur-xl"
                aria-hidden="true"
              />
              <div className="relative">
                <BrandLogo size="xl" />
              </div>
            </motion.div>

            {/* Step 4: Main Heading — WELCOME TO */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-mono-code text-xs font-semibold uppercase tracking-[0.42em] text-[#B9B5CC] sm:text-sm"
            >
              WELCOME TO
            </motion.p>

            {/* Step 5: Brand Heading — DEVdi AGENCY (Letter-by-Letter Animation) */}
            <h1
              aria-label="DEVdi AGENCY"
              className="mt-3 flex flex-wrap items-center justify-center font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[64px]"
            >
              {BRAND_LETTERS.map((char, idx) => {
                const isBrandPrefix = idx < 5;
                if (char === ' ') {
                  return <span key={`space-${idx}`} className="w-3 sm:w-4" aria-hidden="true" />;
                }
                return (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 24, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.35 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isBrandPrefix
                        ? 'devdi-gradient-text inline-block drop-shadow-[0_0_24px_rgba(139,25,255,0.4)]'
                        : 'inline-block text-white drop-shadow-[0_0_18px_rgba(53,184,255,0.25)]'
                    }
                  >
                    {char}
                  </motion.span>
                );
              })}
            </h1>

            {/* Step 6: Tagline with Subtle Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 inline-flex items-center rounded-full border border-[#35B8FF]/35 bg-[#050414]/80 px-5 py-2 shadow-[0_0_28px_rgba(53,184,255,0.28)]"
            >
              <span className="font-mono-code text-xs font-semibold tracking-[0.28em] text-[#35B8FF] sm:text-sm">
                BUILD • CREATE • GROW
              </span>
            </motion.div>

            {/* Step 7: Supporting Text Fade & Upward Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-lg text-sm leading-relaxed text-[#F8FAFC]/85 sm:text-base"
            >
              Where Ideas Become Digital Experiences.
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
