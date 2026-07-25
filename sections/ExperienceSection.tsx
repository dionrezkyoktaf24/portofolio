'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const experienceItems = [
  {
    title: 'Fullstack Developer',
    institution: 'Telkom School',
    period: '2023 — Present',
    details: ['Build end-to-end web applications.', 'Develop frontend and backend systems.', 'Deliver scalable and maintainable solutions.'],
  },
  {
    title: 'UI/UX Designer',
    institution: 'Telkom School',
    period: '2024 — Present',
    details: ['Design clean and intuitive interfaces.', 'Focus on visual hierarchy and consistency.', 'Transform ideas into user-friendly experiences.'],
  },
  {
    title: 'Problem Solver',
    institution: 'Telkom School',
    period: '2024 — Present',
    details: ['Analyze and resolve technical challenges.', 'Debug and optimize application performance.', 'Develop efficient and scalable solutions.'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="pt-24">
      <SectionHeading title="Professional Journey" subtitle="Experience" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 lg:grid-cols-3"
      >
        {experienceItems.map((item, index) => (
          <motion.article
            key={item.title}
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.08 }}
            className="rounded-[2rem] border border-border bg-surface/80 p-8 shadow-glow"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">{item.period}</p>
            <h3 className="mt-4 text-xl font-semibold text-heading">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.institution}</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-text">
              {item.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-accent" />
                  {detail}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
