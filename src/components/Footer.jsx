import React from 'react'
import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-400 py-12 border-t border-navy-900 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary-500 text-white flex items-center justify-center shadow-soft">
              <Layers className="w-4 h-4" />
            </div>
          </div>

          <p className="text-xs text-navy-400">
            &copy; {new Date().getFullYear()} Software Labs. All rights reserved. Professional Software Engineering.
          </p>

          <div className="flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#cta" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
