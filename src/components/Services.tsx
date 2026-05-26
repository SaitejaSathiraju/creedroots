'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BookOpen,
  FileSearch,
  PenTool,
  CheckCircle,
  BarChart3,
  ClipboardList,
  RefreshCw,
  Layers,
  GitBranch,
  GraduationCap,
  Send,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Service {
  title: string
  description: string
  icon: LucideIcon
  featured: boolean
}

const services: Service[] = [
  {
    title: 'Literature Review',
    description:
      'Comprehensive review and synthesis of existing scholarly literature relevant to your research domain.',
    icon: BookOpen,
    featured: true,
  },
  {
    title: 'Manuscript Review',
    description:
      'Detailed evaluation of your manuscript for academic rigor, coherence, and journal-readiness.',
    icon: FileSearch,
    featured: false,
  },
  {
    title: 'Research Paper Writing',
    description:
      'Full-spectrum assistance in crafting original, publication-quality research papers.',
    icon: PenTool,
    featured: true,
  },
  {
    title: 'Proof-Reading',
    description:
      'Meticulous review for grammar, punctuation, consistency, and academic style compliance.',
    icon: CheckCircle,
    featured: false,
  },
  {
    title: 'Data Analysis',
    description:
      'Qualitative data analysis with rigorous methodology and clear result interpretation.',
    icon: BarChart3,
    featured: false,
  },
  {
    title: 'Survey Questionnaire Preparation',
    description:
      'Design of validated, methodologically sound survey instruments for primary research.',
    icon: ClipboardList,
    featured: false,
  },
  {
    title: 'Paraphrasing',
    description:
      'Expert rephrasing that preserves meaning while ensuring originality and academic integrity.',
    icon: RefreshCw,
    featured: false,
  },
  {
    title: 'Structure Reconstruction',
    description:
      'Reorganizing confused drafts into logical, reviewer-friendly structures with clear methodology flow.',
    icon: Layers,
    featured: false,
  },
  {
    title: 'Literature Matrix Synthesis',
    description:
      'Systematic mapping of existing literature to identify clean research gaps using connected papers methodology.',
    icon: GitBranch,
    featured: false,
  },
  {
    title: 'Academic Tone Polishing',
    description:
      'Converting informal writing into standard third-person passive voice required by elite journals.',
    icon: GraduationCap,
    featured: false,
  },
  {
    title: 'Publication Guidance',
    description:
      'Strategic guidance on journal selection, submission protocols, and response to reviewer feedback.',
    icon: Send,
    featured: true,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.article
      variants={cardVariants}
      className={cn(
        'group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300',
        'hover:-translate-y-1 hover:shadow-lg hover:border-gold-400/30',
        service.featured && 'lg:col-span-2'
      )}
    >
      {/* Featured gold gradient top border */}
      {service.featured && (
        <div className="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl gradient-gold" />
      )}

      <div
        className={cn(
          'flex',
          service.featured
            ? 'flex-col gap-5 sm:flex-row sm:items-start'
            : 'flex-col gap-5'
        )}
      >
        {/* Icon */}
        <div
          className={cn(
            'flex shrink-0 items-center justify-center rounded-full bg-gold-200/60 text-gold-600',
            service.featured ? 'h-14 w-14' : 'h-12 w-12'
          )}
        >
          <service.icon
            className={cn(
              'transition-transform duration-300 group-hover:scale-110',
              service.featured ? 'h-6 w-6' : 'h-5 w-5'
            )}
            strokeWidth={1.8}
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-2.5">
          <h3
            className={cn(
              'font-semibold text-navy-900',
              service.featured ? 'text-xl' : 'text-lg'
            )}
          >
            {service.title}
          </h3>
          <p
            className={cn(
              'text-sm leading-relaxed text-gray-500',
              service.featured && 'max-w-lg'
            )}
          >
            {service.description}
          </p>
        </div>
      </div>

      {/* Subtle hover shimmer overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-gold-400/[0.03] to-transparent" />
    </motion.article>
  )
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-cream-50 py-24 md:py-32"
    >
      {/* Subtle background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mx-auto mb-16 max-w-2xl text-center md:mb-20"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
            What We Offer
          </span>

          <h2 className="font-display text-4xl font-bold text-navy-900 md:text-5xl">
            Our Services
          </h2>

          <div className="section-divider mx-auto mt-6" />

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-500">
            End-to-end support for every stage of your research journey.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
