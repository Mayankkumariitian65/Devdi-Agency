import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import AboutShowreel from '../AboutShowreel';
import { ImageReveal, TextReveal } from '../MotionPrimitives';

export default function AboutPreview() {
  return (
    <section id="about-preview" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Balanced Two-Column Layout: Left Text, Right ~48% Cinematic Showreel Frame */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <TextReveal direction="left">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
                WHO WE ARE
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.14] text-white sm:text-4xl lg:text-[44px]">
                CRAFTING DIGITAL SYSTEMS THAT FEEL{' '}
                <span className="devdi-gradient-text">ALIVE AND PURPOSEFUL.</span>
              </h2>
            </TextReveal>

            <TextReveal direction="left" delay={0.3}>
              <p className="mt-5 text-base leading-relaxed text-[#B9B5CC] sm:text-[17px]">
                DEVdi is a creative digital agency combining software engineering, interactive
                interfaces, visual design, and digital strategy to help brands build a strong,
                distinctive online presence.
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-[#B9B5CC] sm:text-[17px]">
                Explore our story, core principles, and four-stage workflow from discovery to
                long-term digital growth.
              </p>
            </TextReveal>

            <TextReveal direction="up" delay={0.42}>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="devdi-gradient-bg inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,25,255,0.6)] transition-transform hover:scale-[1.03]"
                >
                  <span>Explore About Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </TextReveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal direction="right">
              <AboutShowreel />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
