import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-clip cyber-glow holo-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--border-accent)] bg-[var(--card-bg)] p-6 sm:p-8"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
                  // SYS.PROJECT_{project.number}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="cyber-clip-sm inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)] transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.details.problemStatement}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                  Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.details.solution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.details.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)] shadow-[0_0_6px_var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                  My Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.details.myContribution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                  Technology Stack
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="cyber-clip-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5 font-mono">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-clip-sm inline-flex min-h-10 items-center gap-2 border border-[var(--border-accent)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-clip-sm cyber-glow inline-flex min-h-10 items-center gap-2 bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 dark:text-[#05060A]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="text-xs text-[var(--text-secondary)]">
                    // Demo link not available yet
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                [ Close ]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
