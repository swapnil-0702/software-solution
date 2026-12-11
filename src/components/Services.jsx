import React from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, ArrowRight, Code, Server, Network } from 'lucide-react'

export default function Services() {
  const services = [
    {
      title: 'Custom Web Applications',
      icon: Code,
      desc: 'Modern, scalable web applications built with clean architecture and user-focused experiences.',
    },
    {
      title: 'Java & Spring Boot Development',
      icon: Server,
      desc: 'Robust backend applications and REST APIs built with Java and Spring Boot for secure, scalable, and high-performance systems.',
    },
    {
      title: 'API & Systems Integration',
      icon: Network,
      desc: 'Seamless integration of APIs, databases, and external systems to create reliable connected solutions.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section
      id="services"
      className="py-20 bg-white border-t border-navy-100/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-50 text-navy-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-navy-200/60">
            <LayoutGrid className="w-3.5 h-3.5 text-primary-500" />
            <span>Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Tailored Engineering Services
          </h2>

          <p className="mt-4 text-navy-600">
            End-to-end software development services built for modern speed
            and scalability.
          </p>
        </motion.div>

        {/* Animated Service Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((item, i) => {
            const Icon = item.icon

            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.3,
                  ease: 'easeOut',
                }}
                className="group relative p-8 rounded-2xl bg-navy-50/50 border border-navy-100 hover:border-primary-400/80 transition-colors duration-300 hover:shadow-soft-lg hover:shadow-primary-500/10 flex flex-col justify-between"
              >
                <div>

                  {/* Card Top */}
                  <div className="flex items-center justify-between mb-6">

                    {/* Number */}
                    <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-lg group-hover:bg-primary-500 group-hover:text-white group-hover:scale-105 transition-all duration-300 shadow-sm">
                      0{i + 1}
                    </div>

                    {/* Icon */}
                    <div className="w-9 h-9 rounded-lg bg-white border border-navy-100 text-navy-500 flex items-center justify-center group-hover:text-primary-600 group-hover:border-primary-200 transition-colors">
                      <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-navy-950 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-navy-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Learn More */}
                <div className="mt-8 pt-4 border-t border-navy-100/60 flex items-center gap-2 text-xs font-semibold text-navy-500 group-hover:text-primary-600 transition-colors">
                  <span>Learn more</span>

                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}