'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '@/types/project';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const dialogVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      previousActiveElement.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeydown);
      closeButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeydown);
      previousActiveElement.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm px-4 py-8 sm:px-8"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            variants={dialogVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-[#07101c] shadow-glow"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-8">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-accentSoft">Project details</p>
                <h3 id="project-modal-title" className="mt-2 text-2xl font-semibold text-heading sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text transition hover:border-accent hover:text-accent"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <div className="overflow-hidden rounded-3xl border border-border bg-surface">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={700}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 rounded-3xl border border-border bg-background/70 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Role</p>
                    <p className="text-sm leading-6 text-text">{project.role}</p>
                  </div>
                  <div className="space-y-2 rounded-3xl border border-border bg-background/70 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span key={technology} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4 rounded-3xl border border-border bg-background/70 p-6">
                  <div>
                    <h4 className="text-base font-semibold text-heading">Overview</h4>
                    <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-semibold text-heading">Features</p>
                      <ul className="mt-3 space-y-3 text-sm leading-7 text-muted">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex gap-2">
                            <span className="mt-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-heading">Challenges</p>
                      <ul className="mt-3 space-y-3 text-sm leading-7 text-muted">
                        {project.challenges.map((challenge) => (
                          <li key={challenge} className="flex gap-2">
                            <span className="mt-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-4 rounded-3xl border border-border bg-background/70 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-heading">Keep exploring</p>
                    <p className="text-sm text-muted">Open source and live demo links.</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-border px-5 py-3 text-sm text-text transition hover:border-accent hover:text-accent"
                    >
                      GitHub
                    </a>
                   
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
