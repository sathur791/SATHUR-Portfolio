import { BarChart3, BrainCircuit, Code2, Layers } from 'lucide-react';
import { skillsSection } from '../data/skills';
import { MotionReveal, SectionHeader } from './MotionReveal';

const categoryIcons = {
  BarChart3,
  Code2,
  BrainCircuit,
  Layers,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeader
        label={skillsSection.label}
        heading={skillsSection.heading}
        subtitle={skillsSection.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {skillsSection.categories.map((category, index) => {
          const Icon = categoryIcons[category.icon] || Code2;
          return (
            <MotionReveal key={category.id} delay={index * 0.05}>
              <div className="cyber-clip holo-panel h-full border border-[var(--border)] bg-[var(--card-bg)] p-6 transition-all hover:border-[var(--border-accent)] hover:shadow-[0_0_22px_-8px_var(--accent-glow)]">
                <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="cyber-clip-sm flex h-8 w-8 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-semibold tracking-wide text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
                    MOD_0{index + 1}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="cyber-clip-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
