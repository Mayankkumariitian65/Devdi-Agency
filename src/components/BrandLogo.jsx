import { siteConfig } from '../data/siteConfig';

// Official DEVdi Brand Mark:
// Custom D-shaped symbol with purple-to-blue gradient, coding symbol (</>) inside,
// and White + Purple DEVdi typography on dark presentation.

export default function BrandLogo({ size = 'md', showTagline = false }) {
  const sizes = {
    sm: { box: 'h-9 w-9', icon: 'h-6 w-6', text: 'text-lg' },
    md: { box: 'h-11 w-11', icon: 'h-7 w-7', text: 'text-2xl' },
    lg: { box: 'h-12 w-12', icon: 'h-8 w-8', text: 'text-2xl' },
    xl: { box: 'h-16 w-16', icon: 'h-10 w-10', text: 'text-3xl' },
  };
  const s = sizes[size] || sizes.md;

  if (siteConfig.brandLogoUrl) {
    return (
      <span className="inline-flex items-center gap-3 select-none">
        <img
          src={siteConfig.brandLogoUrl}
          alt="DEVdi Official Logo"
          className={`${s.box} w-auto object-contain`}
        />
        {showTagline && (
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#B9B5CC]">
            BUILD • CREATE • GROW
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="group inline-flex items-center gap-3.5 select-none">
      <span
        className={`relative inline-flex ${s.box} items-center justify-center rounded-xl border border-[#8B19FF]/55 bg-gradient-to-br from-[#17102B] via-[#09071A] to-[#050414] shadow-[0_8px_24px_rgba(139,25,255,0.35),inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 group-hover:scale-105`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className={s.icon} fill="none">
          <defs>
            <linearGradient id="brandMarkGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B19FF" />
              <stop offset="52%" stopColor="#A020F0" />
              <stop offset="100%" stopColor="#35B8FF" />
            </linearGradient>
          </defs>
          <path
            d="M10 10H23C31.2843 10 38 16.7157 38 25C38 33.2843 31.2843 40 23 40H10V10Z"
            stroke="url(#brandMarkGrad)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 21L16 25L19.5 29"
            stroke="#35B8FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 21L30 25L26.5 29"
            stroke="#A020F0"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M24.2 19.5L21.8 30.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(139,25,255,0.35)] ${s.text}`}>
          DEV<span className="text-[#A020F0]">di</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#B9B5CC]">
            BUILD • CREATE • GROW
          </span>
        )}
      </span>
    </span>
  );
}
