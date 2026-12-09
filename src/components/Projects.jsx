import { useState } from 'react';
import { projects, projectsSection } from '../data/projects';
import { MotionReveal, SectionHeader } from './MotionReveal';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeader
        label={projectsSection.label}
        heading={projectsSection.heading}
        subtitle={projectsSection.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <MotionReveal key={project.id} delay={index * 0.06} className="h-full">
            <ProjectCard project={project} onSelect={setSelectedProject} />
          </MotionReveal>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
