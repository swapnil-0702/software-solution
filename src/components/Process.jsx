import React from 'react'
import { motion } from 'framer-motion'
import { GitCommit } from 'lucide-react'

export default function Process() {
  const steps = [
    { num: '01', title: 'Discovery & Scope', desc: 'Understanding requirements, system architecture, and technology selection.' },
    { num: '02', title: 'Design & Prototyping', desc: 'UI/UX mockups, database modeling, and technical design blueprints.' },
    { num: '03', title: 'Iterative Development', desc: 'Agile sprints with regular builds, continuous integration, and feedback loops.' },
    { num: '04', title: 'Launch & Scale', desc: 'Production deployment, cloud provisioning, monitoring, and ongoing optimization.' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const stepVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section id="process" className="py-20 bg-navy-50/40 border-t border-navy-100/80 overflow-hidden">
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
            <GitCommit className="w-3.5 h-3.5" />
            <span>Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Our Development Process
          </h2>
          <p className="mt-4 text-navy-600">
            A structured, transparent pathway from concept to production-ready software.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={stepVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="group p-6 rounded-2xl bg-white border border-navy-100 hover:border-primary-300 shadow-soft hover:shadow-soft-lg hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-primary-500 font-mono group-hover:scale-105 transition-transform inline-block">
                    {step.num}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-primary-200 group-hover:bg-primary-500 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-navy-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
