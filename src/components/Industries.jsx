import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Landmark, HeartPulse, ShoppingBag, Truck } from 'lucide-react'

export default function Industries() {
  const industries = [
    { name: 'FinTech & Banking', icon: Landmark },
    { name: 'Healthcare & Life Sciences', icon: HeartPulse },
    { name: 'E-Commerce & Retail', icon: ShoppingBag },
    { name: 'Logistics & Supply Chain', icon: Truck },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="py-20 bg-navy-50/40 border-t border-navy-100/80 overflow-hidden">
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
            <Building2 className="w-3.5 h-3.5" />
            <span>Sectors</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Industries We Accelerate
          </h2>
          <p className="mt-4 text-navy-600">
            Domain-specific software expertise solving intricate industry requirements.
          </p>
        </motion.div>

        {/* Industry Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
        >
          {industries.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="group p-6 rounded-2xl bg-white border border-navy-100 hover:border-primary-300 shadow-soft hover:shadow-soft-lg hover:shadow-primary-500/10 transition-all duration-300 text-center flex flex-col items-center justify-center cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-105 transition-all duration-300 flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-navy-900 group-hover:text-primary-600 transition-colors text-base">
                  {item.name}
                </h3>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
