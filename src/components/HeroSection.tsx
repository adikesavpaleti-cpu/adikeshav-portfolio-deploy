import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Download, RotateCcw, Upload, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { downloadPlaceholderResume } from '../utils/resumePdf';

const MARQUEE_ITEMS = [
  'Computer Science',
  'Artificial Intelligence',
  'Machine Learning',
  'Web Development',
  'REVA University',
  'Bengaluru',
];

export function HeroSection() {
  const [backdropError, setBackdropError] = useState(false);
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewPhotoUrl) {
        URL.revokeObjectURL(previewPhotoUrl);
      }
    };
  }, [previewPhotoUrl]);

  const handleDownloadResume = () => {
    downloadPlaceholderResume();
    setDownloadFeedback(true);
    window.setTimeout(() => {
      setDownloadFeedback(false);
    }, 3000);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (previewPhotoUrl) {
      URL.revokeObjectURL(previewPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPreviewPhotoUrl(nextUrl);
  };

  const handleResetPhoto = () => {
    if (previewPhotoUrl) {
      URL.revokeObjectURL(previewPhotoUrl);
    }
    setPreviewPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="home" className="relative scroll-mt-16 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-400">
                <span>{PROFILE.university}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span className="font-mono text-xs text-zinc-300 tabular-nums">
                  Expected {PROFILE.expectedGraduation}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.75rem,5.5vw,4.6rem)] font-bold leading-[1.03] tracking-tight text-zinc-50">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
                {PROFILE.heroLead}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
                Self-motivated undergraduate focused on building practical software, strengthening computer science fundamentals, and exploring modern AI and web technologies.
              </p>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD043]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#101014] px-6 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-[#16161C]"
                >
                  <Download className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-xs text-zinc-400"
              >
                {downloadFeedback
                  ? 'Placeholder PDF resume downloaded (Adikeshav_M_Resume_Placeholder.pdf).'
                  : 'Downloads a placeholder PDF resume until the final PDF is supplied.'}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex min-h-[380px] h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] lg:min-h-[440px]">
              {/* Background photography or uploaded local preview */}
              {previewPhotoUrl ? (
                <img
                  src={previewPhotoUrl}
                  alt={`Preview profile photo of ${PROFILE.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : !backdropError ? (
                <img
                  src={PROFILE.heroPortraitBackdrop}
                  alt="Editorial dark architectural backdrop for Adikeshav M profile image placeholder"
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropError(true)}
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#15151C] via-[#0E0E12] to-[#070709]"
                />
              )}

              {/* Measured scrim ensuring WCAG AA contrast for overlaid typography */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  previewPhotoUrl
                    ? 'bg-gradient-to-t from-black/80 via-black/15 to-transparent'
                    : 'bg-gradient-to-t from-black/85 via-black/45 to-black/30'
                }`}
              />

              {/* Top bar inside frame */}
              <div className="relative z-10 flex items-center justify-between px-6 pt-5">
                <span className="font-mono text-xs text-zinc-300">
                  {previewPhotoUrl ? 'Local photo preview' : 'Profile photo placeholder'}
                </span>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">3:4</span>
              </div>

              {/* Center monogram placeholder when no custom photo is previewed */}
              {!previewPhotoUrl ? (
                <div className="relative z-10 flex flex-col items-center justify-center px-6 py-10 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-[#070709]/70 backdrop-blur-sm">
                    <User className="h-9 w-9 text-zinc-300" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {PROFILE.initials}
                  </p>
                  <p className="mt-1 max-w-[22ch] text-xs leading-relaxed text-zinc-300">
                    Portrait slot ready for Adikeshav M&apos;s photograph
                  </p>
                </div>
              ) : (
                <div className="flex-1" />
              )}

              {/* Bottom caption + interactive local photo preview utility */}
              <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/10 bg-black/35 px-6 py-4 backdrop-blur-sm">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-xs text-zinc-300">
                    B.Tech CSE (AI &amp; ML) · Bengaluru
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                    id="profile-photo-preview-input"
                  />
                  {previewPhotoUrl ? (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-black/75"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  ) : (
                    <label
                      htmlFor="profile-photo-preview-input"
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705]"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview Photo</span>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Academic Anchor Row below the Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-white/[0.08] py-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-zinc-500">Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Institution</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              REVA University
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Graduation</p>
            <p className="mt-1 font-mono text-sm font-medium text-zinc-100 tabular-nums sm:text-base">
              Expected 2029
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Location</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              Bengaluru, India
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-b border-white/[0.06] py-3.5"
      >
        <div className="animate-editorial-marquee flex w-max items-center gap-8 whitespace-nowrap text-sm text-zinc-500">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-zinc-700">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
