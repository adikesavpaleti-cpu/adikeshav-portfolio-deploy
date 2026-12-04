import { useEffect, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { CONTACT, EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { downloadPlaceholderResume } from '../utils/resumePdf';
import { SectionHeader } from './SectionHeader';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!previewOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewOpen]);

  const handleDownload = () => {
    downloadPlaceholderResume();
    setDownloaded(true);
    window.setTimeout(() => {
      setDownloaded(false);
    }, 3200);
  };

  return (
    <section
      id="resume"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Explanation & Download Controls */}
          <div className="lg:col-span-7">
            <SectionHeader
              index="05."
              title="Resume"
              description="A downloadable PDF resume placeholder is available below until the final official PDF resume is supplied."
            />

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400">
              The generated placeholder file includes only the verified details listed on this portfolio: education timeline, technical skills, projects, and contact information.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD043]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Placeholder PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#101014] px-5 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-[#16161C]"
              >
                <Eye className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>Preview Document</span>
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-5 text-xs text-zinc-400"
            >
              {downloaded
                ? 'Downloaded Adikeshav_M_Resume_Placeholder.pdf.'
                : 'File format: PDF (A4) · Adikeshav_M_Resume_Placeholder.pdf'}
            </p>
          </div>

          {/* Right Compact Document Sheet Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="font-mono text-xs text-[#F2B705]">
                    Placeholder PDF
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-100">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {PROFILE.program}
                  </p>
                </div>
                <FileText className="h-6 w-6 shrink-0 text-zinc-500" aria-hidden="true" />
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-500">University</dt>
                  <dd className="text-right text-zinc-200">{PROFILE.university}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-500">Expected Graduation</dt>
                  <dd className="font-mono text-zinc-200 tabular-nums">
                    {PROFILE.expectedGraduation}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-500">Skills Listed</dt>
                  <dd className="font-mono text-zinc-200 tabular-nums">
                    {SKILLS.length} core technologies
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-500">Projects Listed</dt>
                  <dd className="text-right text-zinc-200">Todo App, ReScreen</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Resume Preview Modal */}
      {previewOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101014]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div>
                <h3
                  id="resume-preview-title"
                  className="font-display text-lg font-semibold text-zinc-100"
                >
                  Resume Placeholder Preview
                </h3>
                <p className="text-xs text-zinc-400">
                  Temporary structured PDF until the final resume PDF is supplied
                </p>
              </div>
              <button
                type="button"
                aria-label="Close resume preview"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors duration-150 hover:border-white/30 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Paper-toned A4 preview sheet */}
            <div className="overflow-y-auto bg-[#0B0B0E] p-5 sm:p-8">
              <div className="mx-auto max-w-2xl rounded-lg bg-zinc-50 p-7 text-zinc-900 shadow-lg sm:p-10">
                <p className="font-mono text-[11px] text-zinc-500">
                  Placeholder Resume PDF · Pending Official Upload
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold text-zinc-950">
                  {PROFILE.name}
                </h4>
                <p className="mt-1 text-sm text-zinc-700">
                  {PROFILE.program} · {PROFILE.university}, {PROFILE.location}
                </p>
                <p className="mt-2 text-xs text-zinc-600">
                  {CONTACT.email} · {CONTACT.githubHandle} · {CONTACT.linkedinLabel}
                </p>

                <hr className="my-5 border-zinc-200" />

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wide text-zinc-900">
                    Education
                  </h5>
                  <ul className="mt-2.5 space-y-2.5 text-sm">
                    {EDUCATION.map((item) => (
                      <li key={item.id} className="flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-semibold text-zinc-900">{item.degree}</p>
                          <p className="text-xs text-zinc-600">
                            {item.institution}
                            {item.location ? `, ${item.location}` : ''} · {item.detail}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-zinc-600 tabular-nums">
                          {item.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <hr className="my-5 border-zinc-200" />

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wide text-zinc-900">
                    Technical Skills
                  </h5>
                  <p className="mt-2 text-sm text-zinc-700">
                    {SKILLS.map((skill) => skill.name).join(', ')}
                  </p>
                </div>

                <hr className="my-5 border-zinc-200" />

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wide text-zinc-900">
                    Projects
                  </h5>
                  <ul className="mt-2.5 space-y-3 text-sm">
                    {PROJECTS.map((project) => (
                      <li key={project.id}>
                        <p className="font-semibold text-zinc-900">
                          {project.title} — {project.subtitle}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-700">{project.summary}</p>
                        {project.githubUrl ? (
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-600">
                            {project.githubUrl}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-white/30 hover:text-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2 text-sm font-semibold text-[#070709] transition-colors duration-150 hover:bg-[#FFD043]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
