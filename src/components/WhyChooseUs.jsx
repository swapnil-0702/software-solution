import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Award, Users, Star } from 'lucide-react'

export default function WhyChooseUs() {
  const highlights = [
    { icon: Zap, title: 'Rapid Delivery', desc: 'Agile sprints designed for fast iteration cycles and reliable roadmaps.' },
    { icon: ShieldCheck, title: 'Robust Security', desc: 'Secure by design with automated audits, code reviews, and industry compliance.' },
    { icon: Award, title: 'Engineering Excellence', desc: 'Modern tech stacks, clean architectures, and high test coverage.' },
    { icon: Users, title: 'Dedicated Partnership', desc: 'Transparent communication, direct developer access, and long-term support.' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="py-20 bg-white border-t border-navy-100/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-primary-200/60">
            <Star className="w-3.5 h-3.5" />
            <span>Value Proposition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Why Partner With Us
          </h2>
          <p className="mt-4 text-navy-600">
            A software team committed to craftsmanship, transparency, and business value.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group p-6 rounded-2xl bg-navy-50/40 border border-navy-100 hover:border-primary-300 hover:bg-white shadow-sm hover:shadow-soft-lg hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary-100/70 text-primary-600 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-105 flex items-center justify-center mb-5 transition-all duration-300 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
