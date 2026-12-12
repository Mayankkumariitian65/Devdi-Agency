import { useEffect } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import ProjectArtwork from '../ProjectCard/ProjectArtwork';
import { getWhatsAppURL } from '../../config/contact';

export default function ProjectDetailsModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050414]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="devdi-glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050414]/80 text-white hover:border-[#35B8FF] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="group aspect-[16/9] w-full overflow-hidden border-b border-white/10">
          <ProjectArtwork project={project} />
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#35B8FF]">
            {project.category}
          </p>
          <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
            {project.description}
          </p>
          {project.details && (
            <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/85">
              {project.details}
            </p>
          )}

          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B9B5CC]">
                Verified Technologies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#050414]/70 px-3.5 py-1 text-xs font-medium text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="devdi-gradient-bg inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <span>Live Preview</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={getWhatsAppURL()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${project.title} on WhatsApp`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#25D366]/55 bg-[#050414]/85 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:scale-[1.03] hover:border-[#25D366]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>Discuss on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#B9B5CC] hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
