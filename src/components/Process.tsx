'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Lightbulb, FileText, FlaskConical, BookOpen, Send, Trophy } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface Step {
  icon: LucideIcon
  label: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    icon: Lightbulb,
    label: 'Ideation',
    title: 'Define Your Research Idea',
    description:
      'We help you narrow down a viable, publishable research question and identify the right research gap using Literature Matrix Synthesis.',
  },
  {
    icon: FlaskConical,
    label: 'Methodology',
    title: 'Design the Framework',
    description:
      'Structuring the research design — qualitative data analysis, survey questionnaire preparation, and methodology alignment with target journals.',
  },
  {
    icon: FileText,
    label: 'Drafting',
    title: 'Write the Manuscript',
    description:
      'Full-spectrum writing assistance — from the abstract to conclusions — ensuring academic tone, proper structure, and original, AI-free content.',
  },
  {
    icon: BookOpen,
    label: 'Refinement',
    title: 'Polish & Review',
    description:
      'Proof-reading, academic tone polishing, structural reconstruction, and Harvard referencing compliance. Up to two rounds of free revisions.',
  },
  {
    icon: Send,
    label: 'Submission',
    title: 'Publication Guidance',
    description:
      'Strategic journal selection, submission protocols, and expert response to reviewer feedback — maximising acceptance probability.',
  },
  {
    icon: Trophy,
    label: 'Published',
    title: 'Your Research, Recognised',
    description:
      'Peer-reviewed publication in indexed journals — SCOPUS, UGC, or domain-specific — with your research impact documented.',
  },
]

function StepCard({ step, index }: { step: Step; index: number }) {
  const isEven = index % 2 === 0
  const Icon = step.icon
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className={cn(
        'relative flex items-start gap-6 lg:w-[45%] lg:gap-8',
        isEven ? 'lg:self-start lg:pr-16' : 'lg:self-end lg:pl-16',
        index !== 0 && 'lg:-mt-8'
      )}
    >
      <div
        className={cn(
          'group flex w-full flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm',
          'transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/40',
          'hover:shadow-[0_8px_40px_-8px_rgba(212,168,67,0.12)]'
        )}
      >
        <div className="mb-4 flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-200/60 text-gold-600 transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-500">
            Step {index + 1} — {step.label}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-semibold text-navy-900">{step.title}</h3>
        <p className="text-sm leading-relaxed text-gray-500">{step.description}</p>
      </div>

      {/* Connector dot (desktop) */}
      <div
        className={cn(
          'absolute top-8 hidden h-3 w-3 rounded-full border-2 border-gold-400 bg-cream-50 lg:block',
          isEven ? '-right-1.75' : '-left-1.75'
        )}
      />
    </motion.div>
  )
}

export default function Process() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })

  return (
    <section
      id="process"
      className="relative bg-cream-50 py-24 md:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-16 text-center md:mb-20"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
            How It Works
          </span>
          <h2 className="font-display text-4xl font-bold text-navy-900 md:text-5xl">
            Ideas → Manuscripts → Publication
          </h2>
          <div className="section-divider mx-auto mt-6 mb-6" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-500">
            A clear, step-by-step journey from your first spark of curiosity to a
            published, peer-reviewed paper.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-linear-to-b from-gold-400/30 via-gold-400/15 to-transparent lg:block" />

          <div className="flex flex-col gap-10 lg:gap-0">
            {steps.map((step, i) => (
              <StepCard key={step.label} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
