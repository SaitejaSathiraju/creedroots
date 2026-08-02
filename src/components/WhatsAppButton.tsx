'use client'

import { motion } from 'framer-motion'

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/918520937824?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20CredoRoots%20Advisory%20services."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.4)] transition-shadow duration-300 hover:shadow-[0_6px_32px_rgba(37,211,102,0.55)]"
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-white"
        aria-hidden="true"
      >
        <path d="M16.003 3C9.375 3 4 8.374 4 15.003c0 2.138.56 4.241 1.625 6.093L4 29l8.118-1.6a12.025 12.025 0 0 0 3.885.641c6.628 0 12.003-5.373 12.003-12.003C28.006 9.374 22.631 3 16.003 3zm0 22.006a9.978 9.978 0 0 1-3.66-.695l-.261-.11-4.82.95.973-4.72-.17-.27a9.96 9.96 0 0 1-1.065-4.157c0-5.524 4.48-10.003 10.003-10.003S26.006 10.48 26.006 16.003 21.527 25.006 16.003 25.006zm5.498-7.484c-.3-.15-1.775-.875-2.05-.975s-.476-.15-.676.15-.775.975-.951 1.175-.35.225-.65.075a8.177 8.177 0 0 1-2.4-1.482 8.993 8.993 0 0 1-1.661-2.068c-.175-.3-.019-.463.131-.612.136-.135.301-.35.451-.525a2.05 2.05 0 0 0 .301-.5.55.55 0 0 0-.025-.525c-.075-.15-.676-1.627-.926-2.227-.244-.585-.492-.506-.676-.515l-.576-.01a1.103 1.103 0 0 0-.8.376 3.374 3.374 0 0 0-1.051 2.502 5.857 5.857 0 0 0 1.226 3.103c.15.2 2.1 3.202 5.089 4.49.712.305 1.267.487 1.699.623.714.226 1.364.194 1.877.118.572-.086 1.776-.727 2.026-1.428a2.502 2.502 0 0 0 .175-1.428c-.075-.125-.275-.2-.575-.35z" />
      </svg>

      {/* Pulse ring */}
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
    </motion.a>
  )
}
