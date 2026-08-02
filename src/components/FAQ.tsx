'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'Is the content 100% AI-free and plagiarism-free?',
    answer:
      'Yes — absolutely. Every document we produce is written entirely by human experts with domain knowledge. We never use AI writing tools. All submissions come with an originality report confirming under 5% plagiarism, giving you full confidence during peer review.',
  },
  {
    question: 'What types of journals do you support for publication guidance?',
    answer:
      'We support SCOPUS-indexed journals, UGC-CARE listed journals, Clarivate Web of Science journals, and domain-specific peer-reviewed publications across management, engineering, social sciences, and technology disciplines.',
  },
  {
    question: 'How does the 30-day re-edit guarantee work?',
    answer:
      'If a journal reviewer explicitly rejects your paper citing language quality, structural issues, or formatting non-compliance, we will re-edit those specific sections at no additional cost within 30 days of the rejection notice. The guarantee covers only language, structure, and formatting feedback — not rejection for reasons such as insufficient data, topic mismatch, or editorial desk decisions.',
  },
  {
    question: 'How many revision rounds are included?',
    answer:
      'Every engagement includes up to two rounds of structural revisions based on your original brief. Changes to the core thesis, data, or research scope after delivery are treated as change orders and quoted separately — this protects your timeline and ensures scope clarity from day one.',
  },
  {
    question: 'How long does it take to complete a research paper?',
    answer:
      'Turnaround depends on scope and complexity. A full manuscript typically takes 10–21 working days. Literature reviews and manuscript reviews are faster, usually 3–7 working days. We provide a milestone-based schedule at the start of every engagement so you always know where things stand.',
  },
  {
    question: 'Do you follow Harvard referencing style?',
    answer:
      'Yes. Harvard referencing is our standard. We also support APA (7th ed.), MLA, Vancouver, and journal-specific citation styles on request. All references are verified for accuracy and formatted to journal submission guidelines.',
  },
  {
    question: 'Can you help with qualitative data analysis?',
    answer:
      'Yes. We offer qualitative data analysis including thematic analysis, content analysis, grounded theory, and phenomenological frameworks. We help you code your data, interpret findings, and articulate results in a manner that meets journal reviewer expectations.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Simply reach out via our contact form or WhatsApp with a brief description of your research. We will assess your requirements, provide a transparent quote, and assign a subject-matter expert. The process is straightforward — no complex intake forms, no delays.',
  },
  {
    question: 'Is my research kept confidential?',
    answer:
      'Yes. All client work is treated with strict confidentiality. We do not share, publish, or reference your research without explicit written consent. A non-disclosure agreement is available on request.',
  },
  {
    question: 'Do you assist students as well as established researchers?',
    answer:
      'Absolutely. Our services are designed for PhD scholars, postgraduate students, management professionals, faculty members, and institutional researchers at every level — from first-time paper writers to experienced academics seeking expert review.',
  },
]

// JSON-LD structured data for SEO
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.answer,
    },
  })),
}

function FAQCard({ item, index }: { item: FAQItem; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
      className={cn(
        'overflow-hidden rounded-2xl border bg-white transition-colors duration-200',
        open ? 'border-gold-400/40' : 'border-gray-100'
      )}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 px-7 py-5 text-left"
      >
        <span
          className={cn(
            'text-[15px] font-semibold leading-snug transition-colors duration-200',
            open ? 'text-navy-900' : 'text-gray-800'
          )}
        >
          {item.question}
        </span>
        <span
          className={cn(
            'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200',
            open
              ? 'bg-gold-200/60 text-gold-600'
              : 'bg-gray-100 text-gray-500'
          )}
        >
          {open ? (
            <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
          ) : (
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <div className="px-7 pb-6">
              <div className="h-px w-full bg-gray-100 mb-4" />
              <p className="text-sm leading-relaxed text-gray-500">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })

  return (
    <section
      id="faq"
      className="relative bg-cream-50 py-24 md:py-32 overflow-hidden"
    >
      {/* FAQ JSON-LD for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />

      <div className="relative mx-auto max-w-3xl px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
            FAQs
          </span>
          <h2 className="font-display text-4xl font-bold text-navy-900 md:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="section-divider mx-auto mt-6 mb-6" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-500">
            Everything you need to know before starting your research journey
            with CredoRoots.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <FAQCard key={item.question} item={item} index={i} />
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center text-sm text-gray-500"
        >
          Still have questions?{' '}
          <a
            href="#contact"
            className="font-semibold text-gold-600 underline-offset-2 hover:underline"
          >
            Reach out directly
          </a>{' '}
          — we&apos;ll respond within 24 hours.
        </motion.p>
      </div>
    </section>
  )
}
