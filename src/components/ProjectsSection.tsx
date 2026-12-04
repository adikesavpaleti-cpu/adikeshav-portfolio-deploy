import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Layers, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function ProjectVisual({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16161C] via-[#101014] to-[#09090C] p-8 text-center ${className}`}
      >
        {project.id === 'rescreen' ? (
          <Film className="h-9 w-9 text-[#F2B705]" aria-hidden="true" />
        ) : (
          <Layers className="h-9 w-9 text-[#F2B705]" aria-hidden="true" />
        )}
        <p className="mt-3 font-display text-lg font-semibold text-zinc-100">
          {project.title}
        </p>
        <p className="mt-1 text-xs text-zinc-400">{project.subtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04."
          title="Projects"
          description="Selected projects built and explored during undergraduate studies."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014]"
            >
              {/* Media-first 4:3 visual */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0E] text-left focus-visible:outline-offset-[-3px]"
              >
                <ProjectVisual project={project} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-zinc-300">
                  <span className="font-mono tabular-nums">{project.index}</span>
                  <span className="transition-colors duration-150 group-hover:text-[#F2B705]">
                    Inspect project
                  </span>
                </div>
              </button>

              {/* Editorial content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs text-zinc-400">
                    <span className="font-mono text-zinc-500 tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-zinc-600">
                      ·
                    </span>
                    <span>{project.subtitle}</span>
                  </p>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F2B705]"
                  >
                    View Details
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161C] px-4 py-2 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705]"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500">
                      {project.availabilityNote}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101014]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090C]">
              <ProjectVisual project={selectedProject} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014] via-black/25 to-black/30"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-zinc-100 transition-colors duration-150 hover:border-white/40 hover:bg-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs text-zinc-400">
                <span className="font-mono text-[#F2B705] tabular-nums">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>{selectedProject.subtitle}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-50"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {selectedProject.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD043]"
                  >
                    <span>Open GitHub Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="text-sm text-zinc-400">
                    {selectedProject.availabilityNote}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
