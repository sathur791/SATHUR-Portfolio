import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Menu, Terminal, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const { personal, navLinks } = portfolioConfig;
  const [activeId, setActiveId] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      let current = 'home';
      let maxOffset = -1;

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop > maxOffset) {
          maxOffset = el.offsetTop;
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navLinks]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-[var(--border-accent)] bg-[var(--nav-bg)] backdrop-blur-md'
          : 'border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-sm'
      }`}
    >
      {/* Top neon scroll-progress HUD bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span className="cyber-clip-sm inline-flex h-8 items-center gap-2 border border-[var(--border-accent)] bg-[var(--card-bg)] px-3 font-mono text-xs font-semibold tracking-widest text-[var(--accent)] transition-all group-hover:border-[var(--accent)] group-hover:shadow-[0_0_14px_-2px_var(--accent-glow)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>{personal.monogram}</span>
            <span className="hidden text-[10px] font-normal text-[var(--text-secondary)] sm:inline">
              // v2.0
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'font-semibold text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="opacity-60">{isActive ? '[' : ''}</span>
                    <span className="mx-0.5">{link.label}</span>
                    <span className="opacity-60">{isActive ? ']' : ''}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute inset-x-3 -bottom-[2px] h-[2px] bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="ml-3 border-l border-[var(--border)] pl-3">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="cyber-clip-sm inline-flex h-9 w-9 items-center justify-center border border-[var(--border-accent)] bg-[var(--card-bg)] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--border-accent)] bg-[var(--bg)] md:hidden"
          >
            <ul className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`cyber-clip-sm flex items-center justify-between border px-3 py-2.5 font-mono text-xs tracking-wider uppercase transition-colors ${
                        isActive
                          ? 'border-[var(--border-accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                          : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border)] hover:bg-[var(--card-bg)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>// {link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
