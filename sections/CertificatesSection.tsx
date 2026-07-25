'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const certificates = [
  {
    title: 'Front-End Web Development for Beginners',
    issuer: 'Dicoding',
    year: '2025',
    image: '/images/certificates/sertif1.png',
  },
  {
    title: 'Git Basics with GitHub',
    issuer: 'Dicoding',
    year: '2025',
    image: '/images/certificates/sertif2.png',
  },
  {
    title: 'JavaScript Programming Basics',
    issuer: 'Dicoding',
    year: '2025',
    image: '/images/certificates/sertif3.png',
  },
  {
    title: 'Programming Logic (Programming Logic 101)',
    issuer: 'Dicoding',
    year: '2025',
    image: '/images/certificates/sertif4.png',

  },
   {
    title: 'Web Programming Basics',
    issuer: 'Dicoding',
    year: '2025',
    image: '/images/certificates/sertif5.png',

  },
   {
    title: 'Cybersecurity Training',
    issuer: 'Telkom School',
    year: '2025',
    image: '/images/certificates/sertif6.png',

  },
   {
    title: 'Python Programming',
    issuer: 'Special Skill Indonesia',
    year: '2025',
    image: '/images/certificates/sertif7.png',

  },
   {
    title: 'LOGICODIX',
    issuer: 'UNESA',
    year: '2024',
    image: '/images/certificates/sertif8.png',

  },
   {
    title: 'Web Application Development Using Next.js and NestJS Frameworks)',
    issuer: 'Telkom School',
    year: '2026',
    image: '/images/certificates/sertif9.jpeg',

  }
];

export default function CertificatesSection() {
  return (
    <section id="certificates" className="pt-24">
      <SectionHeading title="Validations & Awards" subtitle="Recognition" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {certificates.map((certificate) => (
          <article key={certificate.title} className="overflow-hidden rounded-[2rem] border border-border bg-surface/80 shadow-glow">
            <div className="relative h-48 w-full bg-slate-950/70">
              <Image
                src={certificate.image}
                alt={certificate.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">{certificate.year}</p>
              <h3 className="mt-4 text-xl font-semibold text-heading">{certificate.title}</h3>
              <p className="mt-3 text-sm text-muted">{certificate.issuer}</p>
            </div>
          </article>
        ))}
      </motion.div>
    </section>
  );
}
