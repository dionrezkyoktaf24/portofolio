'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const links = [
  { label: 'LinkedIn', href: 'www.linkedin.com/in/dionnnfinooo' },
  { label: 'Instagram', href: 'https://www.instagram.com/fyinz_/' },
  { label: 'GitHub', href: 'https://github.com/dionrezkyoktaf24' },
];

export default function FooterSection() {
  return (
    <footer className="border-t border-border bg-background/90 px-6 py-10 text-sm text-muted sm:px-10 lg:px-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 Dion Rezky Oktavino. Crafted with modern web technologies.</p>
        <div className="flex flex-wrap items-center gap-4">
          {links.map((link) => (
            <Link key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition hover:text-accent">
              {link.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
