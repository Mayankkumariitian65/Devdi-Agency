import { Link } from 'react-router-dom';
import { ArrowUp, Facebook, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { RevealCard } from '../MotionPrimitives';
import { buildMailtoUrl, isConfiguredUrl, siteConfig } from '../../data/siteConfig';
import { getWhatsAppURL } from '../../config/contact';
import { servicesData } from '../../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialItems = [
    { label: 'LinkedIn', url: siteConfig.social.linkedin, icon: Linkedin },
    { label: 'Instagram', url: siteConfig.social.instagram, icon: Instagram },
    { label: 'Facebook', url: siteConfig.social.facebook, icon: Facebook },
  ].filter((item) => isConfiguredUrl(item.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#09071A] pt-20 pb-12">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8B19FF]/16 via-[#A020F0]/14 to-[#35B8FF]/16 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-8 h-64 w-64 rounded-full border border-[#8B19FF]/15"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[17vw] font-bold leading-none tracking-tighter text-white opacity-[0.025]"
        aria-hidden="true"
      >
        DEVdi
      </div>

      <div className="relative mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <RevealCard delay={0.05} className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#B9B5CC]">
              {siteConfig.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={getWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DEVdi on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25D366]/45 bg-[#050414]/85 text-[#25D366] transition-all hover:scale-110 hover:border-[#25D366] hover:shadow-[0_0_18px_rgba(37,211,102,0.45)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>

              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DEVdi on ${item.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#050414]/80 text-[#B9B5CC] transition-all hover:scale-105 hover:border-[#35B8FF] hover:text-[#35B8FF]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </RevealCard>

          <RevealCard delay={0.14} className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/#services' },
                { label: 'Projects', to: '/#projects' },
                { label: 'Team', to: '/#team' },
                { label: 'Gallery', to: '/#gallery' },
                { label: 'Contact', to: '/#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#B9B5CC] transition-colors hover:text-[#35B8FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealCard>

          <RevealCard delay={0.22} className="lg:col-span-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-white">
              Services
            </h2>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {servicesData.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to="/#services"
                    className="text-[#B9B5CC] transition-colors hover:text-[#35B8FF]"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealCard>

          <RevealCard delay={0.3} className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-white">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex items-center gap-2 text-[#B9B5CC] transition-colors hover:text-[#35B8FF]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#35B8FF]" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with DEVdi on WhatsApp"
                  className="inline-flex items-center gap-2 text-[#B9B5CC] transition-all hover:scale-[1.03] hover:text-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp (+91 8797787409)</span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-[#050414]/80 px-4 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105 hover:border-[#35B8FF] hover:text-[#35B8FF] cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </RevealCard>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#B9B5CC]">
            © {currentYear} DEVdi. All rights reserved.
          </p>
          <p className="font-mono-code text-xs tracking-widest text-[#B9B5CC]">
            BUILD • CREATE • GROW
          </p>
        </div>
      </div>
    </footer>
  );
}
