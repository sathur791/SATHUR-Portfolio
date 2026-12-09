import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
        {/* Futuristic cyber grid, scanlines, and ambient dual-glow */}
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="cyber-scanlines pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-24 left-1/2 z-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.08] blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-[-120px] bottom-[-120px] z-0 h-[360px] w-[360px] rounded-full bg-[var(--accent-secondary)] opacity-[0.06] blur-[140px]"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#05060A]"
        >
          Skip to content
        </a>

        <div className="relative z-10">
          <Navbar />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Journey />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
