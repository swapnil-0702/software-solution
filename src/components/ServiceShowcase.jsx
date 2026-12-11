import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, CheckCircle, Activity, Server, ShieldCheck, Database } from 'lucide-react'

export default function ServiceShowcase() {
  const highlights = [
    'Sub-second latency response with edge CDN routing',
    'Scalable component design system with zero tech debt',
    'Zero-downtime automated CI/CD deployment pipelines',
  ]

  return (
    <section id="showcase" className="py-20 bg-navy-50/40 border-t border-navy-100/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-primary-200/60">
            <Cpu className="w-3.5 h-3.5" />
            <span>Product Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            High-Performance Digital Solutions
          </h2>
          <p className="mt-4 text-navy-600">
            Engineered with modern component systems, optimized performance, and rigorous software architecture.
          </p>
        </motion.div>

        {/* Main Showcase Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-12 rounded-3xl bg-white border border-navy-100 shadow-soft hover:shadow-soft-lg transition-all duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Left Description Column */}
            <div>
              <span className="text-xs font-bold text-primary-500 uppercase tracking-wider">Spotlight</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-navy-950 mt-2 mb-4">Enterprise Grade Applications</h3>
              <p className="text-navy-600 text-sm leading-relaxed mb-6">
                Engineered to handle high concurrency, state synchronization, and complex workflow logic seamlessly.
              </p>
              
              <div className="space-y-3.5">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 text-sm text-navy-700 font-medium"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Interactive Visual Graphic */}
            <div className="relative rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-6 sm:p-8 text-white border border-navy-800 shadow-soft overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-navy-200">Cluster Architecture Topology</span>
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-800/50 font-semibold">
                  100% Operational
                </span>
              </div>

              <div className="py-6 grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-navy-900/80 border border-navy-800">
                  <div className="flex items-center gap-2 text-primary-400 mb-1">
                    <Server className="w-4 h-4" />
                    <span className="text-xs font-semibold text-navy-200">Edge Gateway</span>
                  </div>
                  <span className="text-lg font-bold text-white">0.4ms</span>
                  <span className="text-[10px] text-navy-400 block mt-0.5">Route Resolution</span>
                </div>

                <div className="p-3.5 rounded-xl bg-navy-900/80 border border-navy-800">
                  <div className="flex items-center gap-2 text-primary-400 mb-1">
                    <Database className="w-4 h-4" />
                    <span className="text-xs font-semibold text-navy-200">Distributed DB</span>
                  </div>
                  <span className="text-lg font-bold text-white">99.999%</span>
                  <span className="text-[10px] text-navy-400 block mt-0.5">Data Consistency</span>
                </div>
              </div>

              <div className="pt-4 border-t border-navy-800/80 flex items-center justify-between text-xs text-navy-400">
                <span className="flex items-center gap-1.5 text-navy-300">
                  <ShieldCheck className="w-4 h-4 text-primary-400" /> End-to-End Encryption
                </span>
                <span className="text-primary-400 font-mono text-[11px]">TLS 1.3 Active</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}
