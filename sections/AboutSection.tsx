'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

export default function AboutSection() {
  return (
    <section id="about" className="pt-24">
      <SectionHeading title="About" subtitle="Get to know me" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div className="space-y-6 rounded-[2rem] border border-border bg-surface/80 p-8 shadow-glow backdrop-blur-xl sm:p-10">
          <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Profile</p>
          <h3 className="text-2xl font-semibold text-heading">Professional Journey</h3>
          <p className="text-base leading-8 text-muted">
            Although I'm still early in my journey, I've gained hands-on experience through academic projects, personal development, and freelance web development. Every project has strengthened my technical skills and reinforced my passion for building modern, user-focused digital products.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-background/70 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-accentSoft">Core strengths</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-text">
                <li>High-quality frontend systems</li>
                <li>Design-driven development</li>
                <li>Scalable architecture</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-border bg-background/70 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-accentSoft">Approach</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-text">
                <li>Component-driven UI workflows</li>
                <li>Performance-first implementations</li>
                <li>Clear, maintainable code</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-border bg-surface/80 p-8 shadow-glow backdrop-blur-xl sm:p-10">
          <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Bio</p>
          <div className="mt-6 space-y-4 text-base leading-8 text-muted">
            <p>
              I build modern web applications that combine clean architecture, intuitive user experiences, and reliable performance. My focus is on developing scalable fullstack solutions using modern technologies while continuously improving my skills through real-world projects and hands-on learning.
            </p>
            <p>
              I'm passionate about creating responsive, accessible, and visually refined interfaces while ensuring every application is maintainable and efficient behind the scenes. As an aspiring Fullstack Developer, I enjoy solving complex problems, learning new technologies, and transforming ideas into digital products that deliver meaningful value.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
