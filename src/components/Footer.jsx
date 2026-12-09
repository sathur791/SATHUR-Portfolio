import { Github, Linkedin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function Footer() {
  const { personal, contact, footer } = portfolioConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-accent)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-8 font-mono text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-semibold text-[var(--accent)]">
            {personal.name}
          </span>
          <span aria-hidden="true">//</span>
          <span>{footer.tagline}</span>
          <span aria-hidden="true">//</span>
          <span>© {currentYear}</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-secondary)]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
