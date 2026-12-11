import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Cpu,
  Globe,
  Layers,
  LineChart,
  Palette,
  Search,
  Share2,
} from 'lucide-react';
import { useMotionPreference } from '../../hooks/useMotionPreference';

const iconById = {
  'website-development': Globe,
  '3d-interactive-website-development': Box,
  'ui-ux-design': Layers,
  'branding-creative-design': Palette,
  'digital-marketing': LineChart,
  'seo-optimization': Search,
  'social-media-management': Share2,
  'website-maintenance-technical-support': Cpu,
};

function ServiceVisualEmblem({ type, accent }) {
  return (
    <div
      className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#050414]/85 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3"
      aria-hidden="true"
    >
      <div
        className="absolute inset-2 rounded-xl opacity-25 blur-md"
        style={{ backgroundColor: accent }}
      />
      {type === 'grid' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <rect x="10" y="12" width="44" height="32" rx="6" fill="none" stroke={accent} strokeWidth="2.5" />
          <line x1="10" y1="22" x2="54" y2="22" stroke={accent} strokeWidth="2" />
          <rect x="16" y="28" width="14" height="10" rx="2" fill={accent} fillOpacity="0.4" />
          <rect x="34" y="28" width="14" height="10" rx="2" fill="#8B19FF" fillOpacity="0.45" />
        </svg>
      )}
      {type === 'orbital' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-25 32 32)" fill="none" stroke={accent} strokeWidth="2.2" />
          <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(35 32 32)" fill="none" stroke="#35B8FF" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="7" fill={accent} />
        </svg>
      )}
      {type === 'layers' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <polygon points="32,12 52,22 32,32 12,22" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="2" />
          <polyline points="12,32 32,42 52,32" fill="none" stroke="#35B8FF" strokeWidth="2" />
          <polyline points="12,42 32,52 52,42" fill="none" stroke="#8B19FF" strokeWidth="2" />
        </svg>
      )}
      {type === 'prism' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <polygon points="32,10 54,48 10,48" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2.2" />
          <line x1="32" y1="10" x2="32" y2="48" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>
      )}
      {type === 'pulse' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <polyline points="10,42 24,28 36,36 52,18" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="52" cy="18" r="4" fill="#35B8FF" />
        </svg>
      )}
      {type === 'radar' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <circle cx="32" cy="32" r="20" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="32" cy="32" r="11" fill="none" stroke="#35B8FF" strokeOpacity="0.7" strokeWidth="2" />
          <circle cx="32" cy="32" r="4" fill={accent} />
        </svg>
      )}
      {type === 'nodes' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <line x1="18" y1="20" x2="46" y2="18" stroke="#35B8FF" strokeWidth="2" />
          <line x1="18" y1="20" x2="32" y2="46" stroke={accent} strokeWidth="2" />
          <line x1="46" y1="18" x2="32" y2="46" stroke="#8B19FF" strokeWidth="2" />
          <circle cx="18" cy="20" r="5" fill={accent} />
          <circle cx="46" cy="18" r="5" fill="#35B8FF" />
          <circle cx="32" cy="46" r="5" fill="#8B19FF" />
        </svg>
      )}
      {type === 'shield' && (
        <svg viewBox="0 0 64 64" className="relative h-12 w-12">
          <path d="M32 10L50 18V32C50 43 42 50 32 54C22 50 14 43 14 32V18L32 10Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2.2" />
          <polyline points="24,32 30,38 41,26" fill="none" stroke="#35B8FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

export default function ServiceCard({ service, variant = 'standard', className = '', onLearnMore }) {
  const Icon = iconById[service.id] || Globe;
  const isFeatured = variant === 'featured';
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1, px: 50, py: 50, active: false });
  const { prefersReducedMotion } = useMotionPreference();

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
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale}) translateY(${tilt.active ? '-4px' : '0px'})`,
        transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.35s ease',
      }}
      className={`service-panel devdi-tilt-surface devdi-glass group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 hover:border-[#8B19FF]/70 hover:shadow-[0_24px_60px_-18px_rgba(139,25,255,0.5)] sm:p-7 ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 240px at ${tilt.px}% ${tilt.py}%, rgba(139, 25, 255, 0.24), transparent 72%)`,
          }}
        />
      )}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
        style={{ backgroundColor: service.accent }}
        aria-hidden="true"
      />

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#17102B]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110"
            style={{ color: service.accent }}
            aria-hidden="true"
          >
            <Icon className="h-5 w-5" />
          </div>

          <h3 className={`mt-4 font-display font-bold text-white ${isFeatured ? 'text-2xl' : 'text-xl'}`}>
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B9B5CC]">
            {service.shortDescription}
          </p>
        </div>

        <ServiceVisualEmblem type={service.visualType} accent={service.accent} />
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => onLearnMore?.(service)}
          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#35B8FF] transition-all hover:gap-2.5 cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
