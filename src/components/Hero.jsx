import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Calendar, ArrowRight, Code, ShieldCheck } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-white">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center pt-24 sm:pt-28 lg:pt-32"
        >

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-wider border border-blue-200/70"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENGINEERING • INNOVATION • DELIVERY</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-navy-950 max-w-5xl mx-auto leading-[1.05]"
          >
            Building Scalable Software
            <br />
            for Modern{' '}
            <span className="text-primary-600">
              Businesses
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed"
          >
            We design and develop high-performance web applications,
            enterprise systems, and digital solutions using modern technologies.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          >

            {/* Primary Button */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-primary-600 text-white font-semibold shadow-lg shadow-primary-600/20 hover:bg-primary-700 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Secondary Button */}
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-navy-800 font-semibold border border-navy-100 shadow-sm hover:border-primary-200 hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Code className="w-4 h-4" />
              <span>Explore Our Work</span>
            </a>

          </motion.div>
        </motion.div>

        {/* Technology / Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative max-w-5xl mx-auto mt-20 pb-20"
        >

          {/* Security Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute -top-5 right-0 sm:right-4 z-20 bg-white rounded-2xl shadow-xl border border-navy-100 px-4 py-3 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>

            <div className="text-left">
              <p className="text-xs font-bold text-navy-950">
                Enterprise Security
              </p>
              <p className="text-[11px] text-navy-500 mt-0.5">
                Secure & reliable systems
              </p>
            </div>
          </motion.div>

          {/* Browser Window */}
          <div className="relative rounded-3xl bg-white border border-navy-100 shadow-2xl shadow-navy-900/10 overflow-hidden">

            {/* Browser Header */}
            <div className="h-12 sm:h-14 border-b border-navy-100 flex items-center px-4 sm:px-6 gap-2">

              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />

              <div className="ml-4 text-xs sm:text-sm text-navy-400 font-mono">
                software-core-engine.app
              </div>

            </div>

            {/* Dashboard Preview */}
            <div className="p-5 sm:p-8 bg-gradient-to-br from-white to-blue-50/40">

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                {/* Card 1 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl border border-navy-100 p-5 shadow-sm"
                >
                  <p className="text-xs text-navy-500">
                    Applications
                  </p>

                  <p className="mt-2 text-2xl font-bold text-navy-950">
                    24+
                  </p>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl border border-navy-100 p-5 shadow-sm"
                >
                  <p className="text-xs text-navy-500">
                    API Requests
                  </p>

                  <p className="mt-2 text-2xl font-bold text-navy-950">
                    98K+
                  </p>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl border border-navy-100 p-5 shadow-sm"
                >
                  <p className="text-xs text-navy-500">
                    Technologies
                  </p>

                  <p className="mt-2 text-2xl font-bold text-navy-950">
                    12+
                  </p>
                </motion.div>

                {/* Card 4 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-navy-950 rounded-2xl p-5 shadow-sm"
                >
                  <p className="text-xs text-white/60">
                    System Status
                  </p>

                  <p className="mt-2 text-2xl font-bold text-white">
                    Online
                  </p>
                </motion.div>

              </div>

              {/* Technology Row */}
              <div className="mt-5 bg-white rounded-2xl border border-navy-100 p-5 sm:p-6">

                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400 mb-4">
                  Modern Technology Stack
                </p>

                <div className="flex flex-wrap gap-3">

                  {[
                    'Java',
                    'Spring Boot',
                    'React',
                    'Node.js',
                    'MongoDB',
                    'MySQL',
                    'AWS',
                    'REST APIs',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 rounded-lg bg-navy-50 border border-navy-100 text-xs sm:text-sm font-medium text-navy-700 hover:border-primary-300 hover:text-primary-600 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  )
}