import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import TeamCard from '../TeamCard/TeamCard';
import { teamMembers } from '../../data/team';
import { TextReveal } from '../MotionPrimitives';

export default function TeamSection() {
  const [paused, setPaused] = useState(false);
  const railRef = useRef(null);

  const nudgeScroll = (dir) => {
    setPaused(true);
    if (railRef.current) {
      railRef.current.scrollBy({
        left: dir === 'next' ? 460 : -460,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="team" className="relative overflow-hidden bg-[#09071A]/75 py-20 sm:py-28">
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

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => nudgeScroll('prev')}
              aria-label="Previous team profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-colors hover:border-[#35B8FF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeScroll('next')}
              aria-label="Next team profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-colors hover:border-[#35B8FF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#050414] px-4 py-1.5 text-xs font-medium text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
                  <span>Auto Scroll</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#A020F0]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Automatic Horizontal Right-to-Left Large Portrait Carousel (1-2 prominent cards visible at a time) */}
      <div
        ref={railRef}
        className={`mt-10 overflow-x-auto ${paused ? 'marquee-paused' : ''}`}
      >
        <div
          className="marquee-wrapper"
          aria-label="Automatic right-to-left team showcase"
        >
          <div className="team-marquee-track-rtl gap-8 px-6 py-4">
            {[...teamMembers, ...teamMembers].map((member, idx) => (
              <TeamCard key={`${member.id}-${idx}`} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
