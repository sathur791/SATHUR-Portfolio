import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Cpu, MapPin, Radio } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function Hero() {
  const { hero, personal } = portfolioConfig;

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-between px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:px-8"
    >
      <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {/* HUD Availability Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="cyber-clip-sm holo-panel mb-7 inline-flex items-center gap-2.5 border border-[var(--border-accent)] bg-[var(--card-bg)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span>{hero.availability}</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl md:leading-[1.06]"
          >
            Turning Data Into{' '}
            <span className="cyber-text-glow text-[var(--accent)]">
              Meaningful Insights.
            </span>
          </motion.h1>

          {/* Supporting Role & Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-mono text-xs font-medium tracking-wider uppercase text-[var(--accent-secondary)] sm:text-sm"
          >
            &gt; {personal.name} // {personal.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={hero.primaryCta.href}
              onClick={(e) => handleScrollTo(e, hero.primaryCta.href)}
              className="cyber-clip cyber-glow group inline-flex min-h-11 items-center gap-2 bg-[var(--accent)] px-6 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase text-white transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:text-[#05060A]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={hero.secondaryCta.href}
              onClick={(e) => handleScrollTo(e, hero.secondaryCta.href)}
              className="cyber-clip holo-panel inline-flex min-h-11 items-center border border-[var(--border-accent)] bg-[var(--card-bg)] px-6 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          {/* Technology Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-2"
            aria-label="Core technologies"
          >
            {hero.highlights.map((tech) => (
              <span
                key={tech}
                className="cyber-clip-sm border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Futuristic Holographic Orbital HUD Card */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Profile telemetry overview"
          className="cyber-clip holo-panel relative overflow-hidden border border-[var(--border-accent)] bg-[var(--card-bg)] p-5 lg:col-span-5"
        >
          {/* Subtle animated HUD vertical sweep */}
          <div
            aria-hidden="true"
            className="animate-hud-sweep pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[var(--accent)]/10 to-transparent"
          />

          {/* Top telemetry bar */}
          <div className="relative z-10 mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-[11px] tracking-widest uppercase">
            <span className="flex items-center gap-2 text-[var(--accent)]">
              <Cpu className="h-3.5 w-3.5" />
              <span>HUD // {personal.monogram}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)]">
              <Radio className="h-3 w-3" />
              <span>ONLINE</span>
            </span>
          </div>

          {/* Concentric Orbital Vector Graphic */}
          <div
            aria-hidden="true"
            className="relative z-10 mb-5 flex h-28 items-center justify-center border border-[var(--border)] bg-[var(--bg)]/70"
          >
            <svg
              viewBox="0 0 120 120"
              className="h-24 w-24 overflow-visible"
              fill="none"
            >
              <circle
                cx="60"
                cy="60"
                r="48"
                stroke="var(--border-accent)"
                strokeWidth="1"
                strokeDasharray="6 6"
                className="animate-orbit-slow origin-center"
              />
              <circle
                cx="60"
                cy="60"
                r="34"
                stroke="var(--accent)"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeDasharray="18 8 4 8"
                className="animate-orbit-reverse origin-center"
              />
              <circle
                cx="60"
                cy="60"
                r="18"
                stroke="var(--accent-secondary)"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
              <circle cx="60" cy="60" r="4" fill="var(--accent)" />
              <line
                x1="6"
                y1="60"
                x2="24"
                y2="60"
                stroke="var(--accent)"
                strokeOpacity="0.4"
              />
              <line
                x1="96"
                y1="60"
                x2="114"
                y2="60"
                stroke="var(--accent)"
                strokeOpacity="0.4"
              />
            </svg>
            <span className="absolute right-2.5 bottom-1.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--text-secondary)]">
              AI/ML · ANALYTICS
            </span>
          </div>

          <dl className="relative z-10 space-y-3.5 font-mono text-xs">
            <div>
              <dt className="text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
                Education
              </dt>
              <dd className="mt-1 leading-relaxed text-[var(--text-primary)]">
                {personal.education}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
                Institution
              </dt>
              <dd className="mt-1 text-[var(--text-primary)]">
                {personal.college}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
                Current Focus
              </dt>
              <dd className="mt-1 leading-relaxed text-[var(--accent)]">
                {personal.currentFocus}
              </dd>
            </div>
            <div className="flex items-center gap-1.5 border-t border-[var(--border)] pt-3 text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              <span>{personal.location}</span>
            </div>
          </dl>
        </motion.aside>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="mt-12 flex items-center"
      >
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, '#about')}
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="cyber-clip-sm inline-flex h-7 w-7 items-center justify-center border border-[var(--border-accent)] bg-[var(--card-bg)] text-[var(--accent)]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
          <span>Scroll_Down</span>
        </a>
      </motion.div>
    </section>
  );
}
