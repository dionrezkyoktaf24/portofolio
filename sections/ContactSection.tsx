'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export default function ContactSection() {
  return (
    <section id="contact" className="pt-24">
      <SectionHeading title="Ready to start the next chapter?" subtitle="Contact" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="rounded-[2rem] border border-border bg-surface/85 p-8 shadow-glow backdrop-blur-xl sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Let&apos;s collaborate</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
              Let's build something meaningful together—combining creativity, modern technology, and thoughtful development to bring great ideas to life.
            </h3>
          </div>
          <div className="space-y-4 text-sm leading-7 text-muted">
            <p>
              Send an email to discuss your project, request collaboration, or schedule a call.
            </p>
            <Button as="a" href="mailto:dionvinorezky@gmail.com" className="rounded-full">
              Send an email
            </Button>
            <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">or</p>
            <div className="rounded-3xl border border-border bg-background/70 p-5">
              <p className="text-sm font-semibold text-heading">Available on</p>
              <p className="mt-2 text-muted">LinkedIn, Twitter, GitHub</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
