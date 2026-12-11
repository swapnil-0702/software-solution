import React from 'react'
import { motion } from 'framer-motion'
import { WHATSAPP_LINK } from '../config'

/**
 * Floating bottom-right WhatsApp button that redirects users to chat with the business number.
 */
export default function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.07, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.24)] transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.58 22.10 A 11.5 11.5 0 1 1 9.74 25.14 L 4.5 26.8 Z M 12.2 10.3 C 12.7 10.3 13.0 10.6 13.2 11.0 L 14.0 12.9 C 14.2 13.3 14.1 13.7 13.8 14.0 L 13.2 14.6 C 14.0 16.1 15.4 17.5 16.9 18.3 L 17.5 17.7 C 17.8 17.4 18.2 17.3 18.6 17.5 L 20.5 18.3 C 20.9 18.5 21.2 18.8 21.2 19.3 C 21.2 20.4 20.3 21.2 19.2 21.2 C 15.2 21.2 10.3 16.3 10.3 12.3 C 10.3 11.2 11.1 10.3 12.2 10.3 Z"
        />
      </svg>
    </motion.a>
  )
}
