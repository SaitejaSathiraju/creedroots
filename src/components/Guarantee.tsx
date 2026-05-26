'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, RefreshCw, FileWarning } from 'lucide-react'

const pillars = [
  {
    icon: ShieldCheck,
    title: '30-Day Re-Edit Protection',
    description:
      'If a reviewer rejects your paper strictly on language, structure, or formatting grounds, we will re-edit those exact sections at no charge within 30 days of submission.',
  },
  {
    icon: RefreshCw,
    title: 'Two Free Revision Rounds',
    description:
      'Every engagement includes up to two rounds of structural revisions based on your original brief — delivered transparently, with no hidden costs.',
  },
  {
    icon: FileWarning,
    title: 'Scope-Clear Contract',
    description:
      'Changes to the core thesis or data after delivery incur a documented change-order fee — protecting both your timeline and ours from unplanned scope creep.',
  },
]

export default function Guarantee() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="guarantee"
      ref={ref}
      className="relative overflow-hidden bg-navy-900 py-24 md:py-32"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-gold-500/[0.04] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
            Our Commitment
          </span>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            The CredoRoots Guarantee
          </h2>
          <div className="section-divider mx-auto mt-6 mb-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-400">
            We don&apos;t promise acceptance — no honest advisory can. What we do
            promise is a safety net grounded in accountability, transparency,
            and craftsmanship.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                }}
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-gold-400/30 hover:bg-white/[0.08]"
              >
                {/* Gold top accent */}
                <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-linear-to-r from-gold-400/0 via-gold-400/60 to-gold-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15">
                  <Icon className="h-5 w-5 text-gold-400" strokeWidth={1.8} />
                </div>

                <h3 className="mb-3 text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {pillar.description}
                </p>
              </motion.article>
            )
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 text-center text-xs text-gray-500"
        >
          Guarantee applies to language, structure, and formatting feedback only.
          Guarantee does not cover rejection for reasons outside our advisory scope
          (e.g., insufficient data, topic fit, or editorial desk decisions).
        </motion.p>
      </div>
    </section>
  )
}
