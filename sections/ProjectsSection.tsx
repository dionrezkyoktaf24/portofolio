'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useMemo, useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectModal from '@/components/ProjectModal';
import projectsData from '@/data/projects';
import type { Project } from '@/types/project';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects = useMemo(() => projectsData, []);

  return (
    <section id="work" className="pt-24">
      <SectionHeading title="Selected Works" subtitle="A gallery of performance-driven applications" />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.08 }}
            className="group overflow-hidden rounded-[2rem] border border-border bg-surface/80 shadow-glow transition hover:-translate-y-1"
          >
            <div className="relative h-72 overflow-hidden bg-slate-950">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.24em] text-accentSoft">
                  Featured
                </span>
                <div className="flex items-center gap-3 text-text">
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label="Project GitHub repository">
                    <FaGithub size={18} />
                  </a>
                  <a href={project.liveDemo} target="_blank" rel="noreferrer" aria-label="Project live demo">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-heading">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                    {technology}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accentSoft"
              >
                View case study
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
