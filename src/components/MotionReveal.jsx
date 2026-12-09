import { motion } from 'framer-motion';

export function MotionReveal({
  children,
  delay = 0,
  className = '',
  y = 16,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ label, heading, subtitle }) {
  return (
    <MotionReveal className="mb-10 sm:mb-12">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
        <span className="h-1.5 w-1.5 bg-[var(--accent-secondary)]" aria-hidden="true" />
        <span>// {label}</span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </MotionReveal>
  );
}
