import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Hammer,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import AboutShowreel from '../../components/AboutShowreel';
import aboutBelieveVisual from '../../assets/images/about-devdi-visual.jpg';
import aboutWorkflowVisual from '../../assets/images/about-workflow-visual.jpg';
import { ImageReveal, TextReveal, TiltCard } from '../../components/MotionPrimitives';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useMotionPreference } from '../../hooks/useMotionPreference';

gsap.registerPlugin(ScrollTrigger);

const beliefPillars = [
  {
    key: 'USER-FIRST DESIGN & QUALITY ENGINEERING',
    badge: 'BUILD',
    text: 'Every digital product begins with clarity, intuitive user journeys, and clean, resilient engineering built for speed and reliability.',
    icon: Hammer,
    accent: '#35B8FF',
  },
  {
    key: 'INNOVATION & PURPOSEFUL CREATIVITY',
    badge: 'CREATE',
    text: 'We combine modern visual craft with interactive 3D web engineering so brands feel memorable without sacrificing usability.',
    icon: Sparkles,
    accent: '#8B19FF',
  },
  {
    key: 'TRANSPARENCY & CONTINUOUS IMPROVEMENT',
    badge: 'TRUST',
    text: 'Open communication, honest timelines, and iterative refinement keep every collaboration focused and aligned with real business goals.',
    icon: ShieldCheck,
    accent: '#A020F0',
  },
  {
    key: 'LONG-TERM BUSINESS VALUE',
    badge: 'GROW',
    text: 'Great digital experiences do more than look impressive—they strengthen audience trust and support measurable digital growth over time.',
    icon: TrendingUp,
    accent: '#35B8FF',
  },
];

const workflowStages = [
  {
    step: '01',
    title: 'DISCOVER',
    description:
      'Understand the client’s business, target audience, core goals, and technical requirements.',
    icon: Compass,
    accent: '#35B8FF',
  },
  {
    step: '02',
    title: 'DESIGN',
    description:
      'Create the visual direction, interface structure, typography hierarchy, and interactive user experience.',
    icon: Layers,
    accent: '#8B19FF',
  },
  {
    step: '03',
    title: 'DEVELOP',
    description:
      'Build, test, and optimize responsive, accessible digital solutions with smooth performance across devices.',
    icon: Hammer,
    accent: '#A020F0',
  },
  {
    step: '04',
    title: 'DELIVER & GROW',
    description:
      'Launch reliably, monitor real-world performance, and support continuous refinement of the digital product.',
    icon: Rocket,
    accent: '#35B8FF',
  },
];

export default function AboutPage() {
  useDocumentTitle('Inside DEVdi | BUILD • CREATE • GROW');
  const pageRef = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.workflow-progress-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-workflow-section',
            start: 'top 74%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.utils.toArray('.about-parallax-visual').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <main ref={pageRef} className="relative overflow-hidden bg-[#050414] pt-24 pb-24">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,25,255,0.2),rgba(53,184,255,0.08)_50%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10">
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <TextReveal direction="up" delay={0.15} reversible>
            <p className="mt-6 font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#35B8FF]">
              ABOUT US • BUILD • CREATE • GROW
            </p>
            <h1 className="mt-2.5 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[54px]">
              INSIDE <span className="devdi-gradient-text">DEVdi.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B9B5CC] sm:text-lg">
              A creative technology agency combining engineering discipline, interactive design, and
              digital strategy to craft experiences that move ambitious brands forward.
            </p>
          </TextReveal>
        </div>

        {/* SECTION 01 — WHO WE ARE */}
        <section id="who-we-are" className="py-16 sm:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <TextReveal direction="left" delay={0.2} reversible>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
                  01 — WHO WE ARE
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[42px]">
                  CREATIVE ENGINEERING BUILT FOR{' '}
                  <span className="devdi-gradient-text">MODERN DIGITAL EXPERIENCES.</span>
                </h2>
              </TextReveal>

              <TextReveal direction="left" delay={0.32} reversible>
                <p className="mt-5 text-base leading-relaxed text-[#F8FAFC] sm:text-lg">
                  DEVdi is a creative digital agency focused on designing and building meaningful
                  digital products that elevate how modern businesses present themselves online.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
                  Our agency identity sits at the intersection of creative engineering, responsive
                  website development, interactive 3D experiences, visual design, and digital
                  strategy. We pair modern engineering with purposeful storytelling so every
                  platform feels memorable and performs reliably.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
                  Rooted in our <span className="font-semibold text-white">BUILD • CREATE • GROW</span>{' '}
                  philosophy, we help startups, organizations, and brands turn ideas into scalable,
                  engaging digital systems designed for clarity and lasting momentum.
                </p>
              </TextReveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal direction="right" delay={0.45} reversible>
                <div className="about-parallax-visual">
                  <AboutShowreel />
                </div>
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* SECTION 02 — WHAT WE BELIEVE (Alternating Left Visual / Right Content) */}
        <section
          id="what-we-believe"
          className="border-t border-white/10 py-16 sm:py-24"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <ImageReveal direction="left" delay={0.45} reversible>
                <div className="about-parallax-visual">
                  <TiltCard reversible glowColor="rgba(53, 184, 255, 0.22)">
                    <div className="devdi-glass group relative overflow-hidden rounded-3xl border border-white/15 bg-[#09071A] p-2 shadow-[0_28px_70px_-20px_rgba(139,25,255,0.45)]">
                      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#050414]">
                        <img
                          src={aboutBelieveVisual}
                          alt="DEVdi 3D obsidian and violet crystalline brand sculpture representing innovation and strategy"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050414]/80 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#050414]/75 px-3.5 py-2 backdrop-blur-md">
                          <span className="font-mono-code text-[10px] tracking-[0.16em] text-[#35B8FF]">
                            PRINCIPLES • USER-FIRST ENGINEERING &amp; STRATEGY
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#35B8FF]" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </ImageReveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <TextReveal direction="right" delay={0.2} reversible>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
                  02 — WHAT WE BELIEVE
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[42px]">
                  WE BELIEVE GREAT DIGITAL EXPERIENCES CREATE{' '}
                  <span className="devdi-gradient-text">REAL IMPACT.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
                  Technology alone is never enough. Meaningful work aligns thoughtful design,
                  disciplined engineering, transparency, and continuous evolution around the real
                  outcomes a business needs.
                </p>
              </TextReveal>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {beliefPillars.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <TiltCard
                      key={item.key}
                      delay={0.1 + idx * 0.1}
                      reversible
                      glowColor={
                        idx % 2 === 0 ? 'rgba(53, 184, 255, 0.22)' : 'rgba(139, 25, 255, 0.24)'
                      }
                    >
                      <article className="devdi-glass group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#09071A]/85 p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-code text-[11px] font-bold tracking-[0.2em] text-[#35B8FF]">
                              {item.badge}
                            </span>
                            <div
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                              style={{ color: item.accent }}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                          </div>
                          <h3 className="mt-3 font-display text-sm font-bold text-white sm:text-base">
                            {item.key}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#B9B5CC] sm:text-sm">
                            {item.text}
                          </p>
                        </div>
                      </article>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 — HOW WE WORK */}
        <section
          id="how-we-work"
          className="about-workflow-section border-t border-white/10 py-16 sm:py-24"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <TextReveal direction="left" delay={0.2} reversible>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
                  03 — HOW WE WORK
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[42px]">
                  FROM THE FIRST IDEA TO A{' '}
                  <span className="devdi-gradient-text">POWERFUL DIGITAL EXPERIENCE.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
                  A transparent four-stage workflow designed to move ideas efficiently from initial
                  research through interactive craftsmanship, launch, and continuous growth.
                </p>
              </TextReveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal direction="right" delay={0.45} reversible>
                <div className="about-parallax-visual">
                  <TiltCard reversible glowColor="rgba(139, 25, 255, 0.24)">
                    <div className="devdi-glass group relative overflow-hidden rounded-3xl border border-white/15 bg-[#09071A] p-2 shadow-[0_28px_70px_-20px_rgba(139,25,255,0.45)]">
                      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#050414]">
                        <img
                          src={aboutWorkflowVisual}
                          alt="DEVdi ascending 3D workflow architecture illustrating Discover, Design, Develop, and Deliver stages"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050414]/80 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#050414]/75 px-3.5 py-2 backdrop-blur-md">
                          <span className="font-mono-code text-[10px] tracking-[0.16em] text-[#35B8FF]">
                            WORKFLOW • DISCOVER → DESIGN → DEVELOP → DELIVER &amp; GROW
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#35B8FF]" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </ImageReveal>
            </div>
          </div>

          {/* Connected Animated Timeline Line (Desktop) */}
          <div className="relative mt-14">
            <div
              className="pointer-events-none absolute left-6 right-6 top-8 hidden h-[2px] overflow-hidden rounded-full bg-white/10 lg:block"
              aria-hidden="true"
            >
              <div className="workflow-progress-line devdi-gradient-bg h-full w-full origin-left" />
            </div>

            <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {workflowStages.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <TiltCard
                    key={stage.step}
                    delay={0.08 + idx * 0.12}
                    reversible
                    glowColor={
                      idx % 2 === 0 ? 'rgba(53, 184, 255, 0.24)' : 'rgba(139, 25, 255, 0.26)'
                    }
                  >
                    <article className="devdi-glass group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#09071A]/90 p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-code inline-flex h-8 items-center rounded-full border border-[#35B8FF]/30 bg-[#050414] px-3 text-xs font-bold text-[#35B8FF]">
                            STAGE {stage.step}
                          </span>
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#050414]/85 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                            style={{ color: stage.accent }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-bold text-white">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#B9B5CC]">
                          {stage.description}
                        </p>
                      </div>

                      <div className="mt-6 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#8B19FF] to-[#35B8FF] transition-all duration-300 group-hover:w-full" />
                    </article>
                  </TiltCard>
                );
              })}
            </div>
          </div>

          {/* Closing CTA Card */}
          <TiltCard delay={0.18} reversible className="mt-16">
            <div className="devdi-glass flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#35B8FF]">
                  READY TO BUILD
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Let&apos;s Create Something Remarkable Together.
                </h3>
                <p className="mt-2 max-w-xl text-sm text-[#B9B5CC] sm:text-base">
                  Explore our recent digital builds or reach out directly to start your project.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/#projects"
                  className="inline-flex min-h-[46px] items-center rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#35B8FF] hover:text-[#35B8FF] sm:text-sm"
                >
                  Explore Our Projects
                </Link>
                <Link
                  to="/#contact"
                  className="devdi-gradient-bg inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_-8px_rgba(139,25,255,0.7)] transition-transform hover:scale-[1.03] sm:text-sm"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </TiltCard>
        </section>
      </div>
    </main>
  );
}
