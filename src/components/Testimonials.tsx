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
    name: 'Chaitanya Kodati',
    role: 'Certified Scrum Master',
    institution: 'Novartis',
    quote:
      'I had the pleasure of collaborating with Sasank on a research paper titled "Smartphones and Their Impact on E-commerce." His exceptional writing, rich vocabulary, and sharp analytical thinking truly elevated the paper. His contribution helped us craft a compelling, insightful study, and I couldn\'t have asked for a better collaborator.',
    stars: 5,
  },
  {
    name: 'Monica Aithabathula',
    role: 'Service Analyst',
    institution: 'Hi-Care',
    quote:
      'Sasank understands how to structure ideas, improve the quality of a paper, identify gaps, guide methodology, refine presentation, and help transform rough concepts into work that actually meets publication standards. Sasank is not someone who simply "writes papers" — he mentors, assists, corrects, pushes for better quality, and genuinely invests himself in the process. If someone is looking for guidance in research paper development and publication preparation, I would confidently recommend CredoRoots.',
    stars: 5,
  },
  {
    name: 'Director – Corporate & Career Services',
    role: 'Great Lakes Institute of Management',
    institution: '',
    quote:
      'During his journey as a management student, Sasank always demonstrated a strong inclination towards research and academic inquiry. I had the privilege of co-authoring a couple of research papers with him, which were subsequently published — a testament to his dedication, curiosity, and rigor. As he now embarks on his professional journey, supporting researchers in bringing their work to publication, I am delighted to see him channel his passion into a meaningful career. I wish him every success in this new chapter and am confident that he will continue to make significant contributions to the research community through his exceptional work and commitment to excellence.',
    stars: 5,
  },
  {
    name: 'Abhishek Saxena',
    role: 'Manager',
    institution: 'Razorpay',
    quote:
      'Research can often be a daunting and tedious process, but Sasank brought an infectious enthusiasm and a resilient problem-solving attitude to every hurdle we faced. He possesses a rare blend of creative thinking and academic discipline. He was instrumental in shaping our research narrative, resulting in a finalized paper that we are both immensely proud of. Beyond his sharp technical skills, Sasank is an excellent communicator and a deeply supportive collaborator. He is genuinely intrigued by the research world, and I recommend him for any future research endeavours or academic pursuits.',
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
            {t.institution ? `${t.role} · ${t.institution}` : t.role}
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
