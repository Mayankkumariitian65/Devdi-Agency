import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import TeamCard from '../TeamCard/TeamCard';
import { teamMembers } from '../../data/team';
import { TextReveal } from '../MotionPrimitives';
import { useMotionPreference } from '../../hooks/useMotionPreference';

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1
  );

  const touchStartX = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();

  const totalMembers = teamMembers.length;

  // Responsive card count: 1 prominent portrait on mobile, 2 on tablet/desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const updateCount = () => setVisibleCount(mq.matches ? 2 : 1);
    updateCount();
    mq.addEventListener('change', updateCount);
    return () => mq.removeEventListener('change', updateCount);
  }, []);

  const stepMember = useCallback(
    (delta, isManual = false) => {
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => (prev + delta + totalMembers) % totalMembers);
      if (isManual) {
        setTimerResetKey((k) => k + 1);
      }
    },
    [totalMembers]
  );

  const jumpToMember = useCallback(
    (targetIdx) => {
      const normalized = ((targetIdx % totalMembers) + totalMembers) % totalMembers;
      if (normalized === activeIndex) return;
      setDirection(normalized > activeIndex ? 1 : -1);
      setActiveIndex(normalized);
      setTimerResetKey((k) => k + 1);
    },
    [activeIndex, totalMembers]
  );

  // Single clean automatic right-to-left slider timer; pauses on hover or user pause,
  // resets cleanly on any manual navigation.
  useEffect(() => {
    if (prefersReducedMotion || isUserPaused || isHovered) return undefined;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalMembers);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isUserPaused, isHovered, timerResetKey, totalMembers]);

  const visibleMembers = Array.from({ length: visibleCount }, (_, offset) => {
    const memberIdx = (activeIndex + offset) % totalMembers;
    return {
      member: teamMembers[memberIdx],
      memberIdx,
    };
  });

  const slideVariants = {
    enter: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? 96 : -96,
            rotateY: dir > 0 ? -8 : 8,
            scale: 0.94,
          },
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
    },
    exit: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -96 : 96,
            rotateY: dir > 0 ? 8 : -8,
            scale: 0.94,
          },
  };

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#09071A]/75 py-20 sm:py-28"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient Purple-Blue Lighting & Subtle Floating Accent Nodes */}
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#8B19FF]/14 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-[#35B8FF]/12 blur-[120px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
        <span className="absolute left-[14%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#35B8FF] shadow-[0_0_10px_#35B8FF]" />
        <span className="absolute left-[76%] top-[14%] h-1.5 w-1.5 rounded-full bg-[#8B19FF] shadow-[0_0_10px_#8B19FF]" />
        <span className="absolute left-[88%] top-[78%] h-2 w-2 rounded-full bg-[#A020F0] shadow-[0_0_12px_#A020F0]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <TextReveal>
            <div className="max-w-2xl">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
                OUR TEAM
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[46px]">
                THE PEOPLE BEHIND <span className="devdi-gradient-text">DEVdi.</span>
              </h2>
              <p className="mt-3 text-base text-[#B9B5CC] sm:text-[17px]">
                Different minds. Different skills. One shared vision.
              </p>
            </div>
          </TextReveal>

          {/* Accessible Top Slider Controls */}
          <div className="relative z-20 flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code rounded-full border border-white/10 bg-[#050414]/80 px-3 py-1.5 text-xs text-[#B9B5CC]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalMembers).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => stepMember(-1, true)}
              aria-label="Previous team member"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050414] text-white transition-all hover:scale-105 hover:border-[#35B8FF] hover:text-[#35B8FF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepMember(1, true)}
              aria-label="Next team member"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050414] text-white transition-all hover:scale-105 hover:border-[#8B19FF] hover:text-[#35B8FF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsUserPaused((p) => !p);
                setTimerResetKey((k) => k + 1);
              }}
              aria-label={isUserPaused ? 'Resume automatic team slider' : 'Pause automatic team slider'}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-[#050414] px-4 py-1.5 text-xs font-medium text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white cursor-pointer"
            >
              {isUserPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
                  <span>Auto Slide</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#A020F0]" aria-hidden="true" />
                  <span>{isHovered ? 'Paused' : 'Pause'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Smooth Framer Motion 3D Team Carousel Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="DEVdi team showcase slider"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              stepMember(1, true);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              stepMember(-1, true);
            }
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              stepMember(delta < 0 ? 1 : -1, true);
            }
            touchStartX.current = null;
          }}
          className="relative mt-10 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#35B8FF]/60"
          style={{ perspective: '1400px' }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${activeIndex}-${visibleCount}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-7 md:grid-cols-2"
            >
              {visibleMembers.map(({ member }) => (
                <TeamCard
                  key={member.id}
                  member={member}
                  animateImmediately
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Member Pagination Dots */}
        <div className="relative z-20 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select team member">
            {teamMembers.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${member.name}`}
                onClick={() => jumpToMember(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'devdi-gradient-bg w-8'
                    : 'w-2.5 bg-white/25 hover:bg-white/55'
                }`}
              />
            ))}
          </div>

          <p className="font-mono-code text-[11px] text-[#B9B5CC]">
            Hover pauses autoplay • Use arrows or swipe to explore all {totalMembers} members
          </p>
        </div>
      </div>
    </section>
  );
}
