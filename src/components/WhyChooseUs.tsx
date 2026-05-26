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
/*  Animated Counter Hook                                             */
/* ------------------------------------------------------------------ */
function useCountUp(
  end: number,
  duration: number = 1.8,
  inView: boolean
) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return count;
}

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 100, suffix: '%', label: 'AI-Free Content' },
  { value: 0, suffix: '%', label: 'Plagiarism Guaranteed' },
  { value: 30, suffix: '-Day', label: 'Re-Edit Guarantee' },
  { value: 2, suffix: ' Rounds', label: 'Free Revisions' },
];

interface USP {
  icon: React.ElementType;
  title: string;
  description: string;
}

const usps: USP[] = [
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
/*  Stat Item                                                         */
/* ------------------------------------------------------------------ */
function StatItem({
  stat,
  inView,
  isLast,
}: {
  stat: Stat;
  inView: boolean;
  isLast: boolean;
}) {
  const count = useCountUp(stat.value, 1.8, inView);

  return (
    <div className="flex flex-1 items-center">
      <div className="flex flex-col items-center w-full text-center py-4 md:py-0">
        <span className="text-gradient-gold text-4xl md:text-5xl font-bold tracking-tight">
          {count}
          {stat.suffix}
        </span>
        <span className="text-sm text-gray-400 mt-2">{stat.label}</span>
      </div>

      {/* Gold vertical divider */}
      {!isLast && (
        <div className="hidden md:block w-px h-16 shrink-0 bg-gold-500/25" />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  USP Card                                                          */
/* ------------------------------------------------------------------ */
function USPCard({
  usp,
  index,
}: {
  usp: USP;
  index: number;
}) {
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
      whileHover={{ y: -2 }}
      className={cn(
        'group rounded-2xl border border-white/10 bg-white/5 p-8',
        'transition-colors duration-300',
        'hover:border-gold-400/30 hover:bg-white/[0.08]'
      )}
    >
      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15">
        <Icon className="h-5 w-5 text-gold-400" strokeWidth={1.8} />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white mb-2">{usp.title}</h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-400">
        {usp.description}
      </p>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */
export default function WhyChooseUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      className="relative gradient-navy bg-grid py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle radial glow */}
      <div className="radial-glow pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* ---- Section Header ---- */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-16 text-center"
        >
          {/* Eyebrow */}
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
            Why CredoRoots
          </span>

          {/* Heading */}
          <h2 className="font-display text-4xl md:text-5xl text-white mb-5">
            The CredoRoots Difference
          </h2>

          {/* Section divider */}
          <div className="section-divider mx-auto mb-5" />

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-gray-400">
            We combine academic integrity, affordability, and meticulous
            attention to detail — so you can focus on what truly matters:
            your research.
          </p>
        </motion.header>

        {/* ---- Animated Stats Bar ---- */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className={cn(
            'mb-16 rounded-2xl border border-white/10 bg-white/5 p-8',
            'backdrop-blur-md'
          )}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-0">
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

        {/* ---- USP Cards Grid ---- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp, i) => (
            <USPCard key={usp.title} usp={usp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
