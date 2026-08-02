'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      damping: 25,
      stiffness: 120,
    },
  },
};

const stats = [
  { value: '7+', label: 'Published Papers' },
  { value: '100%', label: 'AI-Free Content' },
  { value: '30-Day', label: 'Re-Edit Guarantee' },
];

function scrollToSection(id: string) {
  const target = document.querySelector(id);
  if (target) {
    const navHeight = 72;
    const y = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ── Background layers ── */}
      <div className="absolute inset-0 gradient-navy" />
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 radial-glow" />

      {/* ── Content ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center"
      >
        {/* Eyebrow */}
        <motion.p
          variants={childVariants}
          className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-gold-400"
        >
          Trusted Research Consultancy
        </motion.p>

        {/* Heading */}
        <motion.h1
          variants={childVariants}
          className="font-display text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
        >
          Elevating Ideas into
          <br />
          <span className="text-gradient-gold">Impactful Publications.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={childVariants}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl"
        >
          From research ideation to journal publication — we provide expert,
          AI-free guidance at every step of your scholarly journey.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={childVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className={cn(
              'gradient-gold rounded-full px-8 py-4 text-sm font-semibold text-navy-900',
              'shadow-lg shadow-gold-500/20 transition-transform duration-200',
              'hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900'
            )}
          >
            Start Your Journey
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#services')}
            className={cn(
              'rounded-full border border-gold-500 px-8 py-4 text-sm font-semibold text-gold-400',
              'transition-colors duration-200',
              'hover:bg-gold-500/10',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900'
            )}
          >
            Explore Services
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={childVariants}
          className="mx-auto mt-16 flex max-w-xl items-center justify-center divide-x divide-white/10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex-1 px-6 py-2 text-center">
              <p className="text-2xl font-bold text-gradient-gold">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-6 w-6 text-gold-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
