'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ─────────────────────────── constants ─────────────────────────── */

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

const SCROLL_THRESHOLD = 32;

/* ─────────────────────────── animations ─────────────────────────── */

const navVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 260, damping: 30 },
  },
};

const overlayVariants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const drawerVariants = {
  closed: {
    x: '100%',
    transition: { type: 'spring' as const, stiffness: 300, damping: 34 },
  },
  open: {
    x: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 34, delay: 0.05 },
  },
};

const linkItemVariants = {
  closed: { opacity: 0, x: 40 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 24,
      delay: 0.15 + i * 0.06,
    },
  }),
};

const ctaMobileVariants = {
  closed: { opacity: 0, y: 20 },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 24,
      delay: 0.15 + NAV_LINKS.length * 0.06 + 0.05,
    },
  },
};

/* ─────────────────────────── component ─────────────────────────── */

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  /* track scroll position */
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > SCROLL_THRESHOLD);
  });

  /* lock body scroll when drawer is open */
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  /* smooth scroll handler */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setIsMobileOpen(false);

      if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        const navHeight = 72;
        const y = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    },
    [],
  );

  return (
    <>
      {/* ──────────── NAVBAR ──────────── */}
      <motion.header
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
          isScrolled
            ? 'border-b border-white/[0.08] bg-[#0A1628]/80 shadow-[0_1px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl supports-[backdrop-filter]:bg-[#0A1628]/70'
            : 'bg-transparent',
        )}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:h-24 md:px-8 lg:px-10">
          {/* ── Logo ── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="relative z-10 flex shrink-0 items-center gap-3"
          >
            <Image
              src="/images/logo.jpg"
              alt="CredoRoots Advisory"
              width={120}
              height={120}
              className="h-16 w-auto rounded-xl md:h-20"
              priority
            />
            <span className="hidden text-xl font-semibold tracking-tight text-cream-100 sm:inline md:text-2xl">
              CredoRoots
            </span>
          </a>

          {/* ── Desktop Links ── */}
          <ul className="absolute inset-x-0 hidden items-center justify-center gap-1 lg:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="group relative px-3.5 py-2 text-[13.5px] font-medium tracking-wide text-[#F9F6F0]/80 transition-colors duration-300 hover:text-[#F9F6F0]"
                >
                  {label}
                  {/* hover underline */}
                  <span className="absolute bottom-0.5 left-1/2 h-[1.5px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#D4A843] to-[#E8C86A] transition-all duration-300 group-hover:w-[60%]" />
                </a>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA ── */}
          <div className="relative z-10 hidden items-center gap-4 lg:flex">
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#D4A843] via-[#E8C86A] to-[#D4A843] bg-[length:200%_100%] px-6 py-2.5 text-[13px] font-semibold tracking-wide text-[#0A1628] shadow-[0_0_20px_rgba(212,168,67,0.25)] transition-all duration-500 hover:bg-right hover:shadow-[0_0_28px_rgba(212,168,67,0.4)]"
            >
              Get Started
            </motion.a>
          </div>

          {/* ── Hamburger Button ── */}
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => setIsMobileOpen((v) => !v)}
            className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-lg text-[#F9F6F0] transition-colors hover:bg-white/10 lg:hidden"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileOpen ? (
                <motion.span
                  key="x"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      {/* ──────────── MOBILE DRAWER ──────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* backdrop */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* drawer panel */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-y-0 right-0 z-[58] flex w-full max-w-[320px] flex-col border-l border-white/[0.06] bg-[#0A1628]/95 backdrop-blur-2xl sm:max-w-[360px] lg:hidden"
            >
              {/* spacer for top */}
              <div className="h-20" />

              {/* links */}
              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    custom={i}
                    variants={linkItemVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-medium tracking-wide text-[#F9F6F0]/85 transition-colors duration-200 hover:bg-white/[0.06] hover:text-[#F9F6F0]"
                  >
                    {/* decorative dot */}
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#D4A843] to-[#E8C86A] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    {label}
                  </motion.a>
                ))}

                {/* mobile CTA */}
                <motion.div
                  variants={ctaMobileVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="mt-6 px-4"
                >
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#D4A843] via-[#E8C86A] to-[#D4A843] bg-[length:200%_100%] px-6 py-3 text-[14px] font-semibold tracking-wide text-[#0A1628] shadow-[0_0_20px_rgba(212,168,67,0.2)] transition-all duration-500 hover:bg-right"
                  >
                    Get Started
                  </a>
                </motion.div>
              </nav>

              {/* bottom branding in drawer */}
              <div className="border-t border-white/[0.06] px-10 py-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F9F6F0]/30">
                  CredoRoots Advisory
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
