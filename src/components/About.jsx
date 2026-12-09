import { BookOpen, GraduationCap, Target } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { MotionReveal, SectionHeader } from './MotionReveal';

const iconMap = {
  GraduationCap,
  BookOpen,
  Target,
};

export function About() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeader label={about.label} heading={about.heading} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <MotionReveal className="space-y-4 lg:col-span-6">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="border-l-2 border-[var(--border-accent)] pl-4 text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </MotionReveal>

        <div className="grid grid-cols-1 gap-4 lg:col-span-6">
          {about.cards.map((card, index) => {
            const Icon = iconMap[card.icon] || GraduationCap;
            return (
              <MotionReveal key={card.id} delay={index * 0.06}>
                <div className="cyber-clip holo-panel group border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--border-accent)] hover:shadow-[0_0_20px_-8px_var(--accent-glow)]">
                  <div className="flex items-start gap-3.5">
                    <div className="cyber-clip-sm mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-secondary)]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium leading-snug text-[var(--text-primary)]">
                        {card.primary}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {card.secondary}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
