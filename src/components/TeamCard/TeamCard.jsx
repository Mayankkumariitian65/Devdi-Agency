import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { RevealCard } from '../MotionPrimitives';
import { useMotionPreference } from '../../hooks/useMotionPreference';

export default function TeamCard({ member, className = '', animateImmediately = false }) {
  const cardRef = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1, px: 50, py: 50, active: false });

  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number((-(ny - 0.5) * 10).toFixed(2)),
      ry: Number(((nx - 0.5) * 10).toFixed(2)),
      scale: 1.03,
      px: Number((nx * 100).toFixed(1)),
      py: Number((ny * 100).toFixed(1)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, scale: 1, active: false }));
  };

  return (
    <RevealCard
      animateImmediately={animateImmediately}
      className={`h-full w-full ${className}`}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale}) translateY(${tilt.active ? '-4px' : '0px'})`,
          transition:
            'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.35s ease',
        }}
        className="devdi-tilt-surface devdi-glass group relative flex h-full flex-col overflow-hidden rounded-3xl hover:border-[#8B19FF]/75 hover:shadow-[0_24px_60px_-18px_rgba(139,25,255,0.48)]"
      >
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(circle 250px at ${tilt.px}% ${tilt.py}%, rgba(53, 184, 255, 0.22), transparent 72%)`,
            }}
          />
        )}

        {/* Large Prominent Portrait Photograph */}
        <div className="relative h-[260px] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#050414] via-[#17102B] to-[#09071A] md:h-[320px] lg:h-[390px]">
          {member.photoUrl && !imgFailed ? (
            <motion.img
              src={member.photoUrl}
              alt={member.name}
              onError={() => setImgFailed(true)}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div
                className="pointer-events-none absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45"
                style={{
                  background: `radial-gradient(circle at 50% 40%, ${member.accent}, transparent 68%)`,
                }}
                aria-hidden="true"
              />
              <div
                className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-[#050414]/80 font-display text-4xl font-bold text-white shadow-[0_0_40px_rgba(139,25,255,0.3)] transition-transform duration-500 group-hover:scale-105 sm:h-32 sm:w-32"
                style={{ borderColor: `${member.accent}66` }}
              >
                {initials}
              </div>
              <p className="relative mt-4 font-mono-code text-xs uppercase tracking-[0.2em] text-[#B9B5CC]">
                Portrait Photo Placeholder
              </p>
              <p className="relative mt-1 text-[11px] text-[#B9B5CC]/75">
                Replace <code className="font-mono-code">photoUrl</code> in{' '}
                <code className="font-mono-code">src/data/team.js</code>
              </p>
            </div>
          )}

          {/* Subtle bottom gradient overlay for clean visual depth */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09071A] to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Member Info */}
        <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">
            {member.name}
          </h3>

          <p className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-[#35B8FF] sm:text-sm">
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{member.education}</span>
          </p>

          <p className="mt-3.5 text-sm leading-relaxed text-[#B9B5CC] sm:text-[15px]">
            {member.introduction}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-white/10 bg-[#050414]/70 px-3 py-1 text-xs font-medium text-[#F8FAFC]"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <Link
              to={`/team/${member.slug}`}
              className="devdi-gradient-bg inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-transform hover:scale-[1.03]"
            >
              <span>View Profile</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </RevealCard>
  );
}
