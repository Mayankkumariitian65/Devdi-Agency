import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, ArrowUpRight, ExternalLink, MessageCircle } from 'lucide-react';
import { getWhatsAppURL } from '../../config/contact';
import { projectFilterCategories, projectsData } from '../../data/projects';
import ProjectArtwork from '../ProjectCard/ProjectArtwork';
import ProjectDetailsModal from './ProjectDetailsModal';
import { RevealCard, TextReveal, TiltCard } from '../MotionPrimitives';
import { useMotionPreference } from '../../hooks/useMotionPreference';

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalProject, setModalProject] = useState(null);

  const stageRef = useRef(null);
  const wheelLockRef = useRef(false);
  const touchStartYRef = useRef(null);
  const { prefersReducedMotion } = useMotionPreference();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return projectsData;
    return projectsData.filter((p) => p.filterCategory === selectedCategory);
  }, [selectedCategory]);

  // Reset active project safely when category filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  const stepProject = useCallback(
    (dir) => {
      if (dir > 0 && activeIndex < filteredProjects.length - 1) {
        setDirection(1);
        setActiveIndex((prev) => prev + 1);
        return true;
      }
      if (dir < 0 && activeIndex > 0) {
        setDirection(-1);
        setActiveIndex((prev) => prev - 1);
        return true;
      }
      return false;
    },
    [activeIndex, filteredProjects.length]
  );

  // Scoped wheel listener on the showcase stage ONLY:
  // Steps cleanly between projects while releasing normal scroll at boundaries (first/last project).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 18) return;

      const rect = el.getBoundingClientRect();
      // Only intercept when stage is comfortably centered in the viewport
      const inFocus = rect.top <= 140 && rect.bottom >= window.innerHeight * 0.65;
      if (!inFocus) return;

      const movingDown = e.deltaY > 0;
      const canAdvance = movingDown
        ? activeIndex < filteredProjects.length - 1
        : activeIndex > 0;

      if (!canAdvance) return; // Never trap users at first or last project

      e.preventDefault();
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      stepProject(movingDown ? 1 : -1);
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 560);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [activeIndex, filteredProjects.length, stepProject]);

  // Keyboard ArrowUp / ArrowDown navigation inside stage
  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      if (stepProject(1)) e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      if (stepProject(-1)) e.preventDefault();
    }
  };

  // Mobile touch swipe inside preview frame
  const onTouchStart = (e) => {
    touchStartYRef.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartYRef.current;
    if (Math.abs(dx) > 45) {
      stepProject(dx < 0 ? 1 : -1);
    }
    touchStartYRef.current = null;
  };

  const verticalVariants = {
    enter: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, y: dir * 64, scale: 0.94, rotateX: dir * -4 },
    center: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
    exit: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, y: dir * -64, scale: 0.92, rotateX: dir * 4 },
  };

  return (
    <section
      id="projects"
      ref={stageRef}
      tabIndex={0}
      onKeyDown={handleStageKeyDown}
      aria-label="DEVdi Project Showcase"
      className="relative overflow-hidden py-20 outline-none sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <TextReveal>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
              OUR WORK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[46px]">
              Turning Ideas Into{' '}
              <span className="devdi-gradient-text">Digital Experiences.</span>
            </h2>
            <p className="mt-3 text-base text-[#B9B5CC] sm:text-[17px]">
              Explore our selected projects, creative experiments and digital solutions.
            </p>
          </TextReveal>

          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#35B8FF]">
            SCROLL TO EXPLORE PROJECTS
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilterCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'devdi-gradient-bg text-white shadow-[0_6px_20px_-6px_rgba(139,25,255,0.6)]'
                    : 'border border-white/15 bg-[#09071A] text-[#B9B5CC] hover:border-[#35B8FF] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Cinematic Vertical 3D Showcase Stage */}
        {activeProject && (
          <RevealCard delay={0.12}>
            <div
              className="devdi-glass relative mt-8 overflow-hidden rounded-3xl p-6 sm:p-10"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
            {/* Ambient purple-blue lighting */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8B19FF]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#35B8FF]/15 blur-3xl"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeProject.id}
                custom={direction}
                variants={verticalVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid items-center gap-8 lg:grid-cols-12"
              >
                {/* LEFT: Animated Project Details */}
                <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#35B8FF]">
                        {activeProject.category}
                      </span>
                      <span className="font-mono-code text-xs text-[#B9B5CC]">
                        {activeIndex + 1} / {filteredProjects.length}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                      {activeProject.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
                      {activeProject.description}
                    </p>

                    {activeProject.technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/15 bg-[#050414]/70 px-3 py-1 text-xs font-medium text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="devdi-gradient-bg inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_-8px_rgba(139,25,255,0.65)] transition-transform hover:scale-[1.03]"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalProject(activeProject)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-[#050414]/75 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#35B8FF] hover:text-[#35B8FF] cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* RIGHT: Floating 3D Browser Frame Preview */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <TiltCard maxTilt={5} hoverScale={1.03} glowColor="rgba(53, 184, 255, 0.22)">
                    <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#050414] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.85)]">
                    {/* Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#09071A] px-4 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#8B19FF]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#A020F0]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#35B8FF]" />
                      </div>
                      <span className="font-mono-code truncate px-3 text-[11px] text-[#B9B5CC]">
                        {activeProject.liveUrl.replace(/^https?:\/\//, '')}
                      </span>
                      <span className="text-[10px] font-medium text-[#35B8FF]">LIVE</span>
                    </div>

                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ProjectArtwork project={activeProject} />
                    </div>
                  </div>
                  </TiltCard>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Visible Vertical Controls & Progress Dots */}
            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select project">
                {filteredProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View ${proj.title}`}
                    onClick={() => {
                      setDirection(idx >= activeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'devdi-gradient-bg w-8'
                        : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-colors hover:border-[#35B8FF] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  disabled={activeIndex === filteredProjects.length - 1}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050414] text-white transition-colors hover:border-[#35B8FF] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          </RevealCard>
        )}

        {/* Portfolio Final CTA */}
        <TiltCard delay={0.18} maxTilt={3.5} hoverScale={1.02} className="mt-14">
          <div className="devdi-glass flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#35B8FF]">
                NEXT COLLABORATION
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Have a Project in Mind?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#B9B5CC] sm:text-base">
                Let&apos;s build something extraordinary together.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={getWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discuss your project on WhatsApp"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#25D366]/55 bg-[#050414]/85 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:border-[#25D366] hover:shadow-[0_12px_28px_-8px_rgba(37,211,102,0.5)]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="#contact"
                className="devdi-gradient-bg inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(139,25,255,0.75)] transition-transform duration-300 hover:scale-[1.03]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* View Details Modal */}
      <ProjectDetailsModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
