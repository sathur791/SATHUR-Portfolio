import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

function ProjectVisual({ type }) {
  if (type === 'waveform') {
    const heights = [18, 34, 24, 44, 58, 38, 66, 48, 30, 54, 36, 22];
    return (
      <div
        className="cyber-clip-sm relative flex h-32 w-full items-center justify-center gap-1.5 overflow-hidden border border-[var(--border)] bg-[var(--bg)] px-6"
        aria-hidden="true"
      >
        <span className="pointer-events-none absolute top-1.5 left-2 font-mono text-[9px] tracking-widest text-[var(--text-secondary)]">
          AUDIO_SIGNAL
        </span>
        {heights.map((h, idx) => {
          const isPrimary = idx === 4 || idx === 6;
          const isSecondary = idx === 9;
          return (
            <span
              key={idx}
              style={{ height: `${h}%` }}
              className={`w-1.5 transition-all duration-300 ${
                isPrimary
                  ? 'bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]'
                  : isSecondary
                    ? 'bg-[var(--accent-secondary)]'
                    : 'bg-[var(--border)] group-hover:bg-[var(--accent)]/40'
              }`}
            />
          );
        })}
      </div>
    );
  }

  if (type === 'telemetry') {
    return (
      <div
        className="cyber-clip-sm relative flex h-32 w-full items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--bg)] px-5"
        aria-hidden="true"
      >
        <span className="pointer-events-none absolute top-1.5 left-2 font-mono text-[9px] tracking-widest text-[var(--text-secondary)]">
          ANOMALY_TRACE
        </span>
        <svg
          viewBox="0 0 240 80"
          className="h-20 w-full text-[var(--border)]"
          fill="none"
        >
          <line
            x1="0"
            y1="20"
            x2="240"
            y2="20"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="40"
            x2="240"
            y2="40"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="60"
            x2="240"
            y2="60"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <polyline
            points="8,56 44,54 72,48 96,52 118,22 138,58 164,42 198,44 232,38"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="118" cy="22" r="4" fill="var(--accent-secondary)" />
          <circle
            cx="118"
            cy="22"
            r="9"
            stroke="var(--accent-secondary)"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  // 'grid' for SmartWasteGrid
  return (
    <div
      className="cyber-clip-sm relative flex h-32 w-full items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--bg)] p-4"
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute top-1.5 left-2 font-mono text-[9px] tracking-widest text-[var(--text-secondary)]">
        VISION_MATRIX
      </span>
      <div className="mt-2 grid w-full max-w-[200px] grid-cols-4 gap-2">
        {Array.from({ length: 8 }).map((_, idx) => {
          const cyanCell = idx === 1 || idx === 5;
          const pinkCell = idx === 2;
          return (
            <div
              key={idx}
              className={`h-8 border transition-colors duration-300 ${
                cyanCell
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_10px_-3px_var(--accent-glow)]'
                  : pinkCell
                    ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/15'
                    : 'border-[var(--border)] bg-[var(--card-bg)]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function ProjectCard({ project, onSelect }) {
  const handleCardClick = (e) => {
    if (e.target.closest('a')) return;
    onSelect(project);
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={handleCardClick}
      className="cyber-clip holo-panel group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--border-accent)] hover:shadow-[0_0_26px_-8px_var(--accent-glow)]"
    >
      <div>
        <div className="relative overflow-hidden">
          <ProjectVisual type={project.visualType} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 -translate-y-full bg-gradient-to-b from-transparent via-[var(--accent)]/15 to-transparent opacity-0 transition-all duration-700 group-hover:translate-y-[160%] group-hover:opacity-100"
          />
        </div>

        <div className="mt-5 flex items-center justify-between font-mono">
          <span className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
            NODE_{project.number}
          </span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left transition-colors group-hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {project.name}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6">
        <ul
          className="flex flex-wrap gap-1.5"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-4 border-t border-[var(--border)] pt-4 font-mono">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-secondary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
