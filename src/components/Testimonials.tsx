'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Testimonial {
  name: string
  role: string
  institution: string
  quote: string
  stars: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Dr. Priya Menon',
    role: 'Research Scholar',
    institution: 'Anna University',
    quote:
      'CredoRoots helped me transform a disorganised draft into a structured, reviewer-ready manuscript. The academic tone polishing alone made a visible difference in the journal feedback.',
    stars: 5,
  },
  {
    name: 'Arjun Sharma',
    role: 'MBA Candidate',
    institution: 'IIM Indore',
    quote:
      'I had the data but no idea how to frame the methodology. Their literature matrix synthesis gave me a clear research gap and a confident direction for my paper.',
    stars: 5,
  },
  {
    name: 'Ms. Kavitha Rajan',
    role: 'Assistant Professor',
    institution: 'Amrita Vishwa Vidyapeetham',
    quote:
      'Responsive, professional, and deeply knowledgeable. They guided me through the entire submission process — from formatting to response letters for reviewer comments.',
    stars: 5,
  },
  {
    name: 'Rohan Verma',
    role: 'PhD Aspirant',
    institution: 'BITS Pilani',
    quote:
      'The 30-day re-edit guarantee gave me real confidence. When a reviewer flagged a structural issue, CredoRoots turned it around within a week, at no extra cost.',
    stars: 5,
  },
]

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
      ))}
    </div>
  )
}

function TestimonialCard({
  t,
  index,
}: {
  t: Testimonial
  index: number
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      className={cn(
        'group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-8',
        'transition-all duration-300 hover:-translate-y-0.5',
        'hover:border-gold-400/30 hover:shadow-[0_8px_40px_-8px_rgba(212,168,67,0.12)]'
      )}
    >
      {/* Gold quotation mark */}
      <span className="mb-4 font-display text-5xl leading-none text-gold-400/30 select-none">
        &ldquo;
      </span>

      <StarRow count={t.stars} />

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-600 italic">
        {t.quote}
      </blockquote>

      <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
        {/* Avatar placeholder */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-400">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-navy-900">{t.name}</p>
          <p className="text-xs text-gray-400">
            {t.role} · {t.institution}
          </p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })

  return (
    <section
      id="testimonials"
      className="relative bg-cream-50 py-24 md:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
            What Scholars Say
          </span>
          <h2 className="font-display text-4xl font-bold text-navy-900 md:text-5xl">
            Voices from Our Researchers
          </h2>
          <div className="section-divider mx-auto mt-6 mb-6" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-500">
            Real stories from scholars, aspirants, and professionals we&apos;ve
            guided to publication.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
