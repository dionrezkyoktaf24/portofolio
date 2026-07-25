'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Code2, LayoutGrid, Layers, Sparkles, ServerCog, Terminal } from 'lucide-react';

const techItems = [
  { label: 'JavaScript', icon: Code2 },
  { label: 'TypeScript', icon: Code2 },
  { label: 'React / Next', icon: LayoutGrid },
  { label: 'Tailwind CSS', icon: Sparkles },
  { label: 'Node / API', icon: ServerCog },
  { label: 'Prisma', icon: Terminal },
];

export default function TechStackSection() {
  return (
    <section id="expertise" className="pt-24">
      <SectionHeading title="Expertise" subtitle="Tech stack" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {techItems.map(({ label, icon: Icon }) => (
          <motion.article
            key={label}
            variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="rounded-[1.75rem] border border-border bg-background/70 p-6 text-text transition hover:-translate-y-1 hover:border-accent hover:text-accent"
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-border bg-surface text-accent">
              <Icon size={22} />
            </div>
            <h3 className="text-lg font-semibold text-heading">{label}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Carefully crafted solutions with an emphasis on performance, accessibility, and polished presentation.
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
