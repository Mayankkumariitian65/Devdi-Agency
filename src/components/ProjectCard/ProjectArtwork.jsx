// Project Preview Visual Renderer
// Uses object-fit: cover anchored at top inside a clean 16:10 #050414 browser frame
// so 1440x900 screenshots fill edge-to-edge without cropping top navbars or hero copy.

export default function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050414]">
        <img
          src={project.image}
          alt={`${project.title} live website screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#050414] via-[#09071A] to-[#17102B] p-6 sm:p-8">
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-60 w-60 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: project.accent }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: '#8B19FF' }}
        aria-hidden="true"
      />

      <div className="relative my-auto flex flex-col items-center justify-center text-center">
        <div
          className="mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/5 shadow-[0_0_50px_rgba(139,25,255,0.25)]"
          aria-hidden="true"
        >
          <div
            className="h-12 w-12 rounded-2xl border-2 rotate-12"
            style={{ borderColor: project.accent, backgroundColor: `${project.accent}22` }}
          />
        </div>
        <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#35B8FF]">
          {project.category}
        </p>
        <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
          {project.title}
        </p>
      </div>
    </div>
  );
}
