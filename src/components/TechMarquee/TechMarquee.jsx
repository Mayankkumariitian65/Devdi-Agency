import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { techStackItems } from '../../data/techStack';
import { TextReveal } from '../MotionPrimitives';

function TechPill({ item }) {
  return (
    <div className="group mx-2.5 flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-[#09071A]/90 px-5 py-3 shadow-[0_12px_30px_rgba(5,4,20,0.6)] transition-all duration-300 hover:scale-105 hover:border-[#35B8FF]/60 hover:shadow-[0_0_26px_-6px_rgba(53,184,255,0.45)]">
      <span
        className="font-mono-code flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-[#050414] transition-transform duration-300 group-hover:rotate-6"
        style={{ backgroundColor: item.color }}
        aria-hidden="true"
      >
        {item.code}
      </span>
      <div className="leading-tight">
        <p className="font-display text-sm font-semibold text-white">{item.name}</p>
        <p className="text-[11px] text-[#B9B5CC]">{item.category}</p>
      </div>
    </div>
  );
}

export default function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="tech-stack" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <TextReveal>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
              OUR TECHNOLOGY STACK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[46px]">
              POWERED BY <span className="devdi-gradient-text">TECHNOLOGY.</span>
            </h2>
          </TextReveal>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#09071A] px-4 py-1.5 text-xs font-medium text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
                <span>Resume Marquee</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#A020F0]" aria-hidden="true" />
                <span>Pause Marquee</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className={`mt-9 ${paused ? 'marquee-paused' : ''}`}>
        <div className="marquee-wrapper" aria-label="DEVdi technology stack scrolling right to left">
          <div className="marquee-track-rtl py-3">
            {[...techStackItems, ...techStackItems].map((item, idx) => (
              <TechPill key={`${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
