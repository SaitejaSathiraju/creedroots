'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Shield,
  DollarSign,
  BookMarked,
  Zap,
  Search,
  MousePointerClick,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Animated Counter Hook                                               */
/* ------------------------------------------------------------------ */
function useCountUp(end: number, duration: number = 1.8, inView: boolean) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return count;
}

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */
const stats = [
  { value: 100, prefix: '',  suffix: '%', label: 'AI-Free Content' },
  { value: 5,   prefix: '<', suffix: '%', label: 'Plagiarism' },
  { value: 30,  prefix: '',  suffix: '-Day', label: 'Re-Edit Guarantee' },
  { value: 2,   prefix: '',  suffix: ' Rounds', label: 'Free Revisions' },
];

const usps = [
  {
    icon: Shield,
    title: 'AI-Free & Plagiarism-Free',
    description:
      '100% human-written content with verified originality reports. No AI-generated text, ever.',
  },
  {
    icon: DollarSign,
    title: 'Affordable & Flexible Pricing',
    description:
      'Student-friendly rates with transparent pricing and flexible payment options to suit every budget.',
  },
  {
    icon: BookMarked,
    title: 'Harvard Referencing Standard',
    description:
      'Precise formatting in Harvard style and other citation formats, ensuring journal compliance.',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description:
      'Efficient delivery without compromising on quality. Milestone-based tracking keeps you informed.',
  },
  {
    icon: Search,
    title: 'In-Depth Coverage',
    description:
      'Thorough, comprehensive analysis and writing that meets the highest standards of academic rigor.',
  },
  {
    icon: MousePointerClick,
    title: 'Simple Ordering Process',
    description:
      'Straightforward engagement — share your brief, receive a quote, and start your research journey.',
  },
];

/* ------------------------------------------------------------------ */
/*  Stat Item                                                           */
/* ------------------------------------------------------------------ */
function StatItem({
  stat,
  inView,
  isLast,
}: {
  stat: typeof stats[number];
  inView: boolean;
  isLast: boolean;
}) {
  const count = useCountUp(stat.value, 1.8, inView);

  return (
    <div className="flex flex-1 items-center">
      <div className="flex w-full flex-col items-center py-4 text-center md:py-0">
        <span className="text-4xl font-bold tracking-tight text-gold-400 md:text-5xl">
          {stat.prefix}{count}{stat.suffix}
        </span>
        <span className="mt-2 text-sm font-medium text-gray-200">{stat.label}</span>
      </div>
      {!isLast && (
        <div className="hidden h-16 w-px shrink-0 bg-gold-500/30 md:block" />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  USP Card                                                            */
/* ------------------------------------------------------------------ */
function USPCard({ usp, index }: { usp: typeof usps[number]; index: number }) {
  const Icon = usp.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
      whileHover={{ y: -3 }}
      className={cn(
        'group relative rounded-2xl p-8',
        'border border-white/12 bg-[#0F2040]',
        'transition-all duration-300',
        'hover:border-gold-400/50 hover:bg-[#122347]',
        'hover:shadow-[0_8px_32px_-8px_rgba(212,168,67,0.18)]'
      )}
    >
      {/* Top gold accent on hover */}
      <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-linear-to-r from-gold-400/0 via-gold-400 to-gold-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/20 ring-1 ring-gold-400/30">
        <Icon className="h-5 w-5 text-gold-300" strokeWidth={1.8} />
      </div>

      {/* Title */}
      <h3 className="mb-3 text-[17px] font-semibold text-white">{usp.title}</h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-300">{usp.description}</p>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                      */
/* ------------------------------------------------------------------ */
export default function WhyChooseUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-navy-900 py-24 md:py-32"
    >
      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      {/* Radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-125 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/6 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* ── Section Header ── */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
            Why CredoRoots
          </span>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            The CredoRoots Difference
          </h2>
          <div className="section-divider mx-auto mt-6 mb-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-300">
            We combine academic integrity, affordability, and meticulous attention
            to detail — so you can focus on what truly matters: your research.
          </p>
        </motion.header>

        {/* ── Stats Bar ── */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-16 rounded-2xl border border-gold-500/25 bg-[#0F2040] p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-0">
            {stats.map((stat, i) => (
              <StatItem
                key={stat.label}
                stat={stat}
                inView={statsInView}
                isLast={i === stats.length - 1}
              />
            ))}
          </div>
        </motion.div>

        {/* ── USP Cards Grid ── */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {usps.map((usp, i) => (
            <USPCard key={usp.title} usp={usp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
