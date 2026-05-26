'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'

export default function CTA() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-navy-900 py-24 md:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/[0.05] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400"
        >
          Start Today
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="font-display text-4xl font-bold text-white md:text-5xl"
        >
          Ready to Publish Your Next Paper?
        </motion.h2>

        <div className="section-divider mx-auto mt-6 mb-6" />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mx-auto max-w-xl text-base leading-relaxed text-gray-400"
        >
          Share your research brief and we&apos;ll get back to you with a
          transparent quote — usually within 24 hours. No commitment required.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="mailto:contact@credoroots.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 bg-[length:200%_100%] px-8 py-4 text-sm font-semibold text-navy-900 shadow-[0_0_28px_rgba(212,168,67,0.25)] transition-all duration-500 hover:bg-right hover:shadow-[0_0_40px_rgba(212,168,67,0.4)]"
          >
            <Mail className="h-4 w-4" />
            Send Us Your Brief
            <ArrowRight className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="https://wa.me/919999999999?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20CredoRoots%20Advisory%20services."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/5"
          >
            <MessageCircle className="h-4 w-4 text-green-400" />
            Chat on WhatsApp
          </motion.a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500"
        >
          {['100% AI-Free Content', 'Plagiarism-Free Guarantee', '30-Day Re-Edit Protection', 'Response within 24 hrs'].map((tag) => (
            <span key={tag} className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-gold-400" />
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
