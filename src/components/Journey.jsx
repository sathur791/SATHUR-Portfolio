import { portfolioConfig } from '../data/portfolio';
import { MotionReveal, SectionHeader } from './MotionReveal';

export function Journey() {
  const { journey } = portfolioConfig;

  return (
    <section
      id="journey"
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeader
        label={journey.label}
        heading={journey.heading}
        subtitle={journey.subtitle}
      />

      <div className="relative ml-2 border-l border-[var(--border-accent)] pl-6 sm:ml-3 sm:pl-8">
        <div className="space-y-10">
          {journey.items.map((item, index) => {
            const isCurrent = index === journey.items.length - 1;
            return (
              <MotionReveal key={item.id} delay={index * 0.06}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center border bg-[var(--bg)] sm:-left-[39px] ${
                      isCurrent
                        ? 'border-[var(--accent)] shadow-[0_0_10px_var(--accent)]'
                        : 'border-[var(--border-accent)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 ${
                        isCurrent
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--accent-secondary)]'
                      }`}
                    />
                  </span>

                  <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
                    [{String(index + 1).padStart(2, '0')}] {item.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-[var(--border)] bg-[var(--card-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
