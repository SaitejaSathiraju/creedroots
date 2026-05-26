'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Paper {
  title: string
  journal: string
  url: string
}

const papers: Paper[] = [
  {
    title: 'Beneficence of Digital Body Language to Enhance Customer Experience',
    journal: 'Test Engineering & Management (SCOPUS)',
    url: 'http://testmagzine.biz/index.php/testmagzine/article/view/10004',
  },
  {
    title: 'Impact of Hospitality on Customer Purchase Decision in Indian Retail Space',
    journal: 'International Journal of Engineering and Technology',
    url: 'https://www.irjet.net/archives/V7/i5/IRJET-V7I5257.pdf',
  },
  {
    title: 'Impact of Conversational User Interface to Enhance Customer Service in Global Fintech Arena',
    journal: 'International Journal of Innovative Science and Research Technology',
    url: 'https://www.ijisrt.com/impact-of-conversational-user-interface-to-enhance-customer-service-in-global-fintech-arena',
  },
  {
    title: 'Impact of Artificial Intelligence on Productivity of the Employees',
    journal: 'International Journal of Innovative Research in Technology (IJIRT)',
    url: 'https://ijirt.org/article?manuscript=149746',
  },
  {
    title: 'Impact of New Age Start-ups in Progression of the Indian Economy',
    journal: 'International Journal of Current Research',
    url: 'https://journalcra.com/article/impact-new-age-start-ups-progression-indian-economy',
  },
  {
    title: 'Impact of Smart Phones on E-Commerce in Transforming Customer Engagement',
    journal: 'International Journal of Advanced Science and Technology',
    url: '#',
  },
  {
    title: 'Emerging Impact of Artificial Intelligence on Payroll Management',
    journal: 'International Journal of Scientific Research in Engineering and Management (IJSREM)',
    url: '#',
  },
]

function PaperCard({ paper, index }: { paper: Paper; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const number = String(index + 1).padStart(2, '0')
  const hasLink = paper.url !== '#'

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      className={cn(
        'group relative rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8',
        'backdrop-blur-sm transition-all duration-300',
        'hover:border-gold-400/30 hover:-translate-y-0.5',
        'hover:shadow-[0_8px_40px_-12px_rgba(212,168,67,0.15)]'
      )}
    >
      {/* Numbered badge */}
      <span
        className={cn(
          'absolute right-6 top-6 md:right-8 md:top-8',
          'font-display text-sm font-semibold text-gold-400/60',
          'transition-colors duration-300 group-hover:text-gold-400'
        )}
      >
        {number}
      </span>

      {/* Paper title */}
      <h3 className="pr-12 text-lg font-semibold leading-snug text-white">
        {paper.title}
      </h3>

      {/* Journal name */}
      <p className="mt-3 text-sm text-gold-400">{paper.journal}</p>

      {/* Divider */}
      <div className="my-5 h-px w-full bg-white/10" />

      {/* Read paper link */}
      {hasLink ? (
        <a
          href={paper.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center gap-1.5 text-sm text-gold-400',
            'transition-colors duration-200 hover:text-gold-300'
          )}
        >
          Read Paper
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
          Coming Soon
        </span>
      )}
    </motion.article>
  )
}

export default function Portfolio() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-navy-900 py-24 md:py-32"
    >
      {/* Background grid overlay */}
      <div className="bg-grid pointer-events-none absolute inset-0" />

      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[600px] w-[800px] rounded-full bg-gold-500/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-16 text-center md:mb-20"
        >
          {/* Eyebrow */}
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Our Work
          </span>

          {/* Heading */}
          <h2 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl">
            Published Research
          </h2>

          {/* Section divider */}
          <div className="section-divider mx-auto mt-6" />

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            A selection of peer-reviewed publications across diverse academic
            domains.
          </p>
        </motion.div>

        {/* Papers grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {papers.map((paper, index) => (
            <PaperCard key={index} paper={paper} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
