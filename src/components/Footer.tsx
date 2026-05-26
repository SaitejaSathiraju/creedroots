import Image from 'next/image'
import { Link2, Share2, Globe, Mail } from 'lucide-react'

const services = [
  'Literature Review',
  'Manuscript Review',
  'Research Paper Writing',
  'Proof-Reading',
  'Data Analysis',
  'Survey Questionnaire',
  'Paraphrasing',
  'Structure Reconstruction',
  'Literature Matrix Synthesis',
  'Academic Tone Polishing',
  'Publication Guidance',
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why CredoRoots', href: '#why-us' },
  { label: 'Our Process', href: '#process' },
  { label: 'Published Research', href: '#portfolio' },
  { label: 'Our Guarantee', href: '#guarantee' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: Link2, href: '#', label: 'LinkedIn' },
  { icon: Share2, href: '#', label: 'Twitter / X' },
  { icon: Globe, href: '#', label: 'Instagram' },
  { icon: Mail, href: 'mailto:contact@credoroots.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative bg-navy-950 text-gray-400">
      {/* Top gold divider */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <Image
                src="/images/logo.jpg"
                alt="CredoRoots Advisory"
                width={36}
                height={36}
                className="h-9 w-auto rounded-md"
              />
              <span className="text-[17px] font-semibold text-white">
                CredoRoots
              </span>
            </div>
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-gold-400/70">
              Advisory
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Empowering scholars, professionals, and institutions to publish
              impactful, high-quality research. Rooted in credibility. Guided by
              integrity.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-colors duration-200 hover:border-gold-400/40 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div className="lg:col-span-1">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/60">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-gray-500 transition-colors duration-200 hover:text-gold-400"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links column */}
          <div className="lg:col-span-1">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/60">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-gray-500 transition-colors duration-200 hover:text-gold-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-1">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/60">
              Get In Touch
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-gray-500">
              <li>
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-gray-600">
                  Email
                </span>
                <a
                  href="mailto:contact@credoroots.com"
                  className="transition-colors duration-200 hover:text-gold-400"
                >
                  contact@credoroots.com
                </a>
              </li>
              <li>
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-gray-600">
                  WhatsApp
                </span>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-gold-400"
                >
                  +91 99999 99999
                </a>
              </li>
              <li>
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-gray-600">
                  Response Time
                </span>
                Within 24 hours
              </li>
            </ul>

            {/* USP tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {['AI-Free', 'Plagiarism-Free', 'Harvard Referencing'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold-400/20 px-3 py-1 text-[11px] font-medium text-gold-400/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} CredoRoots Advisory. All rights
            reserved.
          </p>
          <p className="text-xs text-gray-600">
            Empowering Research · Rooted in Credibility
          </p>
        </div>
      </div>
    </footer>
  )
}
