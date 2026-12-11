import { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import aboutPosterImg from '../assets/images/devdi-about-poster.jpg';
import { siteConfig } from '../data/siteConfig';
import { useMotionPreference } from '../hooks/useMotionPreference';

// Lazy-loaded 16:9 Studio Showreel frame with automatic poster fallback.
// Supply an MP4/WebM path in siteConfig.media.aboutShowreelVideoUrl (e.g. '/assets/videos/devdi-about-showreel.mp4')
// to activate muted autoplay loop video; until then it displays the generated studio workspace poster honestly.

export default function AboutShowreel({ className = '' }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const { prefersReducedMotion } = useMotionPreference();

  const videoUrl = siteConfig.media.aboutShowreelVideoUrl;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`devdi-glass group relative overflow-hidden rounded-3xl p-2 sm:p-3 ${className}`}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#35B8FF]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#8B19FF]/22 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050414]">
        {inView && videoUrl ? (
          <video
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            poster={aboutPosterImg}
            aria-label="DEVdi creative digital studio coding and design showreel"
            className="h-full w-full object-cover"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <img
            src={aboutPosterImg}
            alt="DEVdi futuristic coding and digital marketing studio workspace preview"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}

        {/* Subtle status pill */}
        <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050414]/80 px-3 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-md">
          <Film className="h-3.5 w-3.5 text-[#35B8FF]" aria-hidden="true" />
          <span>
            {videoUrl
              ? 'DEVdi Studio Showreel'
              : 'Showreel Poster • Add MP4 in siteConfig.js'}
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-[#B9B5CC]">
        <span className="font-mono-code">CREATIVE ENGINEERING &amp; STRATEGY</span>
        <span>BUILD • CREATE • GROW</span>
      </div>
    </div>
  );
}
