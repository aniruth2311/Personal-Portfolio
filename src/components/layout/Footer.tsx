import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE, PORTFOLIO_SECTIONS } from '../../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#05070B]/80 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
          {PORTFOLIO_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(section.id);
              }}
              className="text-slate-400 transition-colors hover:text-[#93C5FD]"
            >
              {section.shortLabel}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            aria-label="Email A. Aniruth"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0D121B] text-slate-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0D121B] text-slate-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0D121B] text-slate-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
