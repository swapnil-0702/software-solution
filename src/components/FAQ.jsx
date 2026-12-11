import React from 'react'
import { motion } from 'framer-motion'
import { HelpCircle } from 'lucide-react'

export default function FAQ() {
  const faqs = [
    { q: 'What software technologies do you specialize in?', a: 'We specialize in modern web architectures including React, Next.js, Node.js, TypeScript, cloud services (AWS/GCP), and high-performance databases.' },
    { q: 'How quickly can a new project start?', a: 'Typically within 1–2 weeks following discovery and scope alignment.' },
    { q: 'Do you provide ongoing support and maintenance?', a: 'Yes, we provide dedicated maintenance agreements, security patching, and progressive feature expansion.' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section id="faq" className="py-20 bg-navy-50/40 border-t border-navy-100/80 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-primary-200/60">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-navy-600">
            Everything you need to know about our engagement models and technical delivery.
          </p>
        </motion.div>

        {/* FAQ Cards Stack */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-6 rounded-2xl bg-white border border-navy-100 hover:border-primary-300 shadow-soft hover:shadow-soft-lg transition-all duration-300"
            >
              <h3 className="font-bold text-navy-950 text-base mb-2">{faq.q}</h3>
              <p className="text-sm text-navy-600 leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
