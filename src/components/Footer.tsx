import { ArrowUp } from 'lucide-react';
import { CONTACT, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-zinc-100">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.university}, {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a
            href={`mailto:${CONTACT.email}`}
            className="transition-colors duration-150 hover:text-zinc-100"
          >
            Email
          </a>
          <a
            href={CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-zinc-300 transition-colors duration-150 hover:text-[#F2B705]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
