import { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { getWhatsAppURL } from '../../config/contact';
import { useMotionPreference } from '../../hooks/useMotionPreference';

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = lazy(() => import('../ThreeDScene/HeroCanvas'));

export default function HeroSection() {
  const { prefersReducedMotion } = useMotionPreference();
  const heroRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !copyRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(copyRef.current, {
        y: -36,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      ref={heroRef}
      className="devdi-space-glow relative flex min-h-screen items-center overflow-hidden bg-[#050414] pt-24 pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Strict Two-Column Grid: 3D Visual stays isolated in the right ~48% column with generous separation */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN */}
          <div ref={copyRef} className="lg:col-span-6 lg:pr-4">
            <motion.div {...fadeUp}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8B19FF]/45 bg-[#09071A]/85 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#35B8FF] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#A020F0]" aria-hidden="true" />
                <span>DEVdi • BUILD • CREATE • GROW</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.09] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                WE BUILD DIGITAL EXPERIENCES THAT{' '}
                <span className="devdi-gradient-text">MOVE BUSINESSES FORWARD.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B9B5CC] sm:text-[17px]">
                From powerful websites and interactive experiences to creative digital strategies,
                DEVdi helps brands build, create, and grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="devdi-gradient-bg inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_35px_-10px_rgba(139,25,255,0.65)] transition-transform hover:scale-[1.03]"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-[#09071A]/75 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:scale-[1.03] hover:border-[#35B8FF] hover:text-[#35B8FF]"
                >
                  <span>Let&apos;s Talk</span>
                </a>

                <a
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with DEVdi on WhatsApp"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#25D366]/45 bg-[#09071A]/80 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-[#25D366] hover:shadow-[0_0_24px_-4px_rgba(37,211,102,0.45)]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Isolated Custom 3D Technology Artwork (~48% desktop width) */}
          <div className="relative h-[340px] w-full overflow-hidden sm:h-[430px] lg:col-span-6 lg:h-[560px]">
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#8B19FF]/15 via-transparent to-[#35B8FF]/15 blur-3xl"
              aria-hidden="true"
            />
            <Suspense fallback={<div className="h-full w-full" />}>
              <HeroCanvas />
            </Suspense>
          </div>
        </div>
      </div>

      <a
        href="#about-preview"
        aria-label="Scroll to About DEVdi preview"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-widest text-[#B9B5CC] transition-colors hover:text-[#35B8FF]"
      >
        <span className="uppercase">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1">
          <ArrowDown className="h-3 w-3 motion-safe:animate-bounce" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
