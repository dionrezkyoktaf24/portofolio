'use client';

import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState('');
  const [hasTyped, setHasTyped] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const fullName = 'Dion Rezky Oktafino.';

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !hasTyped) {
          setHasTyped(true);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasTyped]);

  useEffect(() => {
    if (!hasTyped) return;

    if (displayedText.length < fullName.length) {
      const timer = window.setTimeout(() => {
        setDisplayedText(fullName.slice(0, displayedText.length + 1));
      }, 70);

      return () => window.clearTimeout(timer);
    }
  }, [displayedText, fullName, hasTyped]);

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden pt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 rounded-[2rem] border border-white/5 bg-surface/80 p-8 shadow-glow backdrop-blur-xl sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background/70 px-4 py-2 text-sm text-accentSoft">
            Available for new collaborations
          </div>
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Hello, I&apos;m</p>
            <h1 className="text-4xl font-semibold tracking-tight text-heading sm:text-6xl">
              <span className="inline-block min-h-[1.2em]">
                {displayedText}
                <span className="ml-1 inline-block h-6 w-2 animate-pulse bg-accent align-middle sm:h-8" />
              </span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
              A Junior Fullstack Developer crafting high-conversion digital experiences with crystal precision. Specializing in resilient distributed systems and immersive frontend architecture.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button as="a" href="#work" className="rounded-full">
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="secondary" as="a" href="#contact" className="rounded-full">
              Let's Talk
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
          whileHover={{ y: -10, scale: 1.02, rotate: -1.2 }}
          className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-violet-400/20 bg-background/60 p-5 shadow-[0_35px_100px_rgba(124,58,237,0.28)] backdrop-blur-xl sm:p-6 lg:max-w-[520px]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.15),transparent_26%)]" />
          <div className="absolute -right-8 top-8 h-24 w-24 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute bottom-4 left-4 h-20 w-20 rounded-full bg-sky-500/15 blur-3xl" />
          <div className="relative rounded-[1.9rem] border border-white/10 bg-gradient-to-br from-[#111827]/95 via-[#0f172a]/90 to-[#020617]/95 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_25px_70px_rgba(2,6,23,0.5)]">
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#111827] p-3 shadow-[0_28px_90px_rgba(15,23,42,0.55)]">
              <motion.button
                type="button"
                onMouseDown={() => setIsHolding(true)}
                onMouseUp={() => setIsHolding(false)}
                onMouseLeave={() => setIsHolding(false)}
                onTouchStart={() => setIsHolding(true)}
                onTouchEnd={() => setIsHolding(false)}
                
                animate={isSpinning ? { rotate: 360, scale: 1.03 } : isHolding ? { x: [0, -5, 5, -4, 4, 0], rotate: [-2, 2, -1, 1, 0], scale: 1.02 } : { rotate: 0, scale: 1 }}
                transition={isHolding ? { duration: 0.25, ease: 'easeInOut' } : { duration: 0.9, ease: 'easeInOut' }}
                whileHover={{ y: -8, rotateY: 12, rotateX: 6, scale: 1.04 }}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_24px_80px_rgba(2,6,23,0.7)]"
              >
                <div className="absolute inset-0 bg-[url('/images/projects/card.jpeg')] bg-cover bg-center scale-105 transition duration-500 group-hover:scale-112" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                <div className="absolute left-4 top-4 h-3 w-3 rounded-full bg-white/70 shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
                <div className="absolute right-4 top-4 h-3 w-3 rounded-full bg-violet-400/70 shadow-[0_0_18px_rgba(167,139,250,0.45)]" />
              </motion.button>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-border bg-background/80 p-4 text-sm text-text">
                  <p className="font-semibold text-heading">SMK Telkom Malang</p>
                  <p className="mt-2 text-muted">Student</p>
                </div>
                <div className="rounded-3xl border border-border bg-background/80 p-4 text-sm text-text">
                  <p className="font-semibold text-heading">Focus</p>
                  <p className="mt-2 text-muted">Fullstack Developer</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-10 top-8 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-6 left-4 h-20 w-20 rounded-full bg-sky-500/10 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
