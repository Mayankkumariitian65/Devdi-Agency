import { Mail, MessageCircle, Facebook, Instagram, Linkedin, Sparkles, ArrowUpRight } from 'lucide-react';
import {
  buildMailtoUrl,
  isConfiguredUrl,
  siteConfig,
} from '../../data/siteConfig';
import { getWhatsAppURL } from '../../config/contact';
import { TextReveal, TiltCard } from '../MotionPrimitives';

export default function ContactSection() {
  const configuredSocials = [
    { label: 'LinkedIn', url: siteConfig.social.linkedin, icon: Linkedin },
    { label: 'Instagram', url: siteConfig.social.instagram, icon: Instagram },
    { label: 'Facebook', url: siteConfig.social.facebook, icon: Facebook },
  ].filter((item) => isConfiguredUrl(item.url));

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      {siteConfig.media.ctaVideoUrl && (
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        >
          <source src={siteConfig.media.ctaVideoUrl} type="video/mp4" />
        </video>
      )}

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B19FF]/18 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <TiltCard maxTilt={2.5} hoverScale={1.01} glowColor="rgba(139, 25, 255, 0.2)">
          <div className="devdi-glass relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#35B8FF]/30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full border border-[#8B19FF]/30"
              aria-hidden="true"
            />

            <TextReveal delay={0.2}>
              <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#8B19FF]/45 bg-[#050414]/80 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#35B8FF]">
                <Sparkles className="h-3.5 w-3.5 text-[#A020F0]" aria-hidden="true" />
                <span>START A CONVERSATION</span>
              </div>

              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-[48px]">
                Have a Project in Mind?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-[#B9B5CC] sm:text-[17px]">
                Let&apos;s build something extraordinary together.
              </p>
            </TextReveal>

            {/* Staggered 3D Contact Channel Cards */}
            <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              <TiltCard delay={0.12} maxTilt={6} hoverScale={1.03} glowColor="rgba(53, 184, 255, 0.25)">
                <a
                  href={buildMailtoUrl()}
                  aria-label="Email DEVdi via Gmail"
                  className="group flex h-full items-center justify-between rounded-2xl border border-white/15 bg-[#050414]/85 p-5 text-left transition-colors hover:border-[#35B8FF]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#09071A] text-[#35B8FF] transition-transform duration-300 group-hover:scale-110">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-display text-sm font-bold text-white">
                        Email via Gmail
                      </span>
                      <span className="mt-0.5 block font-mono-code text-[11px] text-[#B9B5CC] break-all">
                        {siteConfig.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#35B8FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </TiltCard>

              <TiltCard delay={0.22} maxTilt={6} hoverScale={1.03} glowColor="rgba(37, 211, 102, 0.25)">
                <a
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with DEVdi on WhatsApp"
                  className="group flex h-full items-center justify-between rounded-2xl border border-[#25D366]/40 bg-gradient-to-br from-[#09071A] via-[#101C26] to-[#0A251D] p-5 text-left shadow-[0_14px_34px_-8px_rgba(37,211,102,0.32)] transition-all hover:border-[#25D366]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#25D366] transition-transform duration-300 group-hover:scale-110">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-display text-sm font-bold text-white">
                        Chat on WhatsApp
                      </span>
                      <span className="mt-0.5 block font-mono-code text-[11px] text-[#B9B5CC]">
                        +91 8797787409
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#25D366] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </TiltCard>
            </div>

            {configuredSocials.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-6">
                {configuredSocials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit DEVdi on ${item.label}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#050414]/75 px-4 py-2 text-xs font-semibold text-white transition-all hover:scale-[1.03] hover:border-[#35B8FF] hover:text-[#35B8FF]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
