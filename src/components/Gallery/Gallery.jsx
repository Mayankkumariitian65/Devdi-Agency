import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, Sparkles } from 'lucide-react';
import { galleryItems, gallerySlides } from '../../data/gallery';
import GalleryLightbox from './GalleryLightbox';
import { TextReveal, TiltCard } from '../MotionPrimitives';
import { useMotionPreference } from '../../hooks/useMotionPreference';

// Asymmetric layout slots for the 4 images per gallery slide:
// [0] Large focal visual, [1] Medium banner visual, [2-3] Supporting visuals
const frameSlotClasses = [
  'lg:col-span-6 lg:row-span-2 min-h-[260px] sm:min-h-[360px] lg:min-h-[430px]',
  'lg:col-span-6 min-h-[200px] sm:min-h-[210px]',
  'lg:col-span-3 min-h-[185px] sm:min-h-[200px]',
  'lg:col-span-3 min-h-[185px] sm:min-h-[200px]',
];

const frameRoleLabels = ['FEATURED FRAME', 'SECONDARY FOCUS', 'DETAIL STUDY', 'STUDIO SLOT'];

export default function Gallery() {
  // Always start sequentially at Slide 01 (Images 01-04) — never restored or randomized
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();

  const totalSlides = gallerySlides.length;
  const currentSlide = gallerySlides[activeSlide] || gallerySlides[0];
  const isLightboxOpen = lightboxIndex !== null;

  // Observe whether the Gallery section is actually visible in the viewport so autoplay
  // never drifts ahead to slides 7-8 while the visitor is still reading earlier sections.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const stepSlide = useCallback(
    (nextIndex, isManual = false) => {
      const wrapped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      if (wrapped === activeSlide) return;
      setDirection(nextIndex >= activeSlide ? 1 : -1);
      setActiveSlide(wrapped);
      if (isManual) {
        setTimerResetKey((k) => k + 1);
      }
    },
    [activeSlide, totalSlides]
  );

  // Strict 5-second sequential autoplay only when Gallery is visible & unpaused
  useEffect(() => {
    if (prefersReducedMotion || !isInView || isHovered || isUserPaused || isLightboxOpen) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isInView, isHovered, isUserPaused, isLightboxOpen, timerResetKey, totalSlides]);

  const slideVariants = {
    enter: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            scale: dir > 0 ? 0.86 : 1.06,
            z: dir > 0 ? -140 : 70,
            rotateX: dir > 0 ? 5 : -5,
          },
    center: {
      opacity: 1,
      scale: 1,
      z: 0,
      rotateX: 0,
    },
    exit: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            scale: dir > 0 ? 0.92 : 0.86,
            z: dir > 0 ? 70 : -140,
            rotateX: dir > 0 ? -4 : 4,
          },
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative overflow-hidden bg-[#09071A]/80 py-20 sm:py-28"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="pointer-events-none absolute -top-20 left-1/3 h-80 w-80 rounded-full bg-[#8B19FF]/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#35B8FF]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <TextReveal>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
              3D VISUAL EXHIBITION
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[46px]">
              DEVdi <span className="devdi-gradient-text">GALLERY.</span>
            </h2>
            <p className="mt-3.5 max-w-xl text-base text-[#B9B5CC] sm:text-[17px]">
              Four curated visual frames per slide across a 52-slot exhibition stage. Explore with
              controls, arrow keys, touch swipe, or 5-second sequential playback.
            </p>
          </TextReveal>

          {/* Controls Bar */}
          <div className="relative z-20 flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code rounded-full border border-white/10 bg-[#050414]/80 px-3.5 py-1.5 text-xs text-[#B9B5CC]">
              Slide {String(activeSlide + 1).padStart(2, '0')} /{' '}
              {String(totalSlides).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => {
                setIsUserPaused((prev) => !prev);
                setTimerResetKey((k) => k + 1);
              }}
              aria-label={isUserPaused ? 'Resume gallery auto-advance' : 'Pause gallery auto-advance'}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-[#050414] px-3.5 text-xs font-medium text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white cursor-pointer"
            >
              {isUserPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
                  <span>{isHovered ? 'Paused' : 'Auto 5s'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => stepSlide(activeSlide - 1, true)}
              aria-label="Previous gallery slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-all hover:scale-105 hover:border-[#35B8FF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepSlide(activeSlide + 1, true)}
              aria-label="Next gallery slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-all hover:scale-105 hover:border-[#8B19FF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Four-Image Slide Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="DEVdi 4-image exhibition gallery"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              stepSlide(activeSlide + 1, true);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              stepSlide(activeSlide - 1, true);
            }
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              stepSlide(delta < 0 ? activeSlide + 1 : activeSlide - 1, true);
            }
            touchStartX.current = null;
          }}
          className="mt-10 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#35B8FF]/60"
          style={{ perspective: '1400px' }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0 : 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
            >
              {currentSlide.items.map((item, idx) => {
                const globalIndex = galleryItems.findIndex((g) => g.id === item.id);
                return (
                  <TiltCard
                    key={item.id}
                    animateImmediately
                    delay={idx * 0.06}
                    maxTilt={5.5}
                    hoverScale={1.03}
                    glowColor={
                      idx % 2 === 0 ? 'rgba(53, 184, 255, 0.24)' : 'rgba(139, 25, 255, 0.26)'
                    }
                    className={frameSlotClasses[idx] || frameSlotClasses[3]}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(globalIndex >= 0 ? globalIndex : 0)}
                      aria-label={`Open ${item.title} in fullscreen viewer`}
                      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#050414] p-4 sm:p-5 text-left transition-colors hover:border-[#8B19FF]/75 hover:shadow-[0_14px_38px_-12px_rgba(139,25,255,0.55)] cursor-pointer"
                    >
                      {item.src ? (
                        <>
                          <img
                            src={item.src}
                            alt={item.alt}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050414]/88 via-[#050414]/20 to-transparent"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          <div
                            className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-50"
                            style={{
                              background: `radial-gradient(circle at 72% 28%, ${item.accent}66, transparent 62%), linear-gradient(135deg, rgba(139,25,255,0.08), rgba(53,184,255,0.06))`,
                            }}
                            aria-hidden="true"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
                            aria-hidden="true"
                          >
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110">
                              <Sparkles className="h-6 w-6 text-[#35B8FF]" />
                            </div>
                          </div>
                        </>
                      )}

                      <div className="relative z-10 flex w-full items-center justify-between gap-2">
                        <span className="font-mono-code rounded-full border border-white/15 bg-[#050414]/80 px-2.5 py-0.5 text-[10px] text-[#35B8FF] backdrop-blur-sm">
                          FRAME {item.slot}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#050414]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="relative z-10 mt-auto">
                        <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#35B8FF]/85">
                          {item.src ? item.category : frameRoleLabels[idx]}
                        </p>
                        <p className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                          {item.title}
                        </p>
                      </div>
                    </button>
                  </TiltCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Index Strip */}
        <div className="relative z-20 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select gallery slide">
            {gallerySlides.map((slide, idx) => (
              <button
                key={slide.index}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Go to gallery ${slide.label}`}
                onClick={() => stepSlide(idx, true)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide
                    ? 'devdi-gradient-bg w-8'
                    : 'w-2.5 bg-white/25 hover:bg-white/55'
                }`}
              />
            ))}
          </div>

          <p className="font-mono-code text-[11px] text-[#B9B5CC]">
            Hover pauses playback • Click any frame for fullscreen lightbox
          </p>
        </div>
      </div>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
