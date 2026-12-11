import React from 'react'
import { motion } from 'framer-motion'
import { FolderGit2, ArrowUpRight, ExternalLink } from 'lucide-react'

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      category: 'SaaS Platform',
      title: 'Enterprise Analytics Engine',
      desc: 'Real-time telemetry and data orchestration pipeline built with React, TypeScript, and micro-frontend architecture.',
      tags: ['React', 'TypeScript', 'Node.js'],
    },
    {
      id: 2,
      category: 'Cloud Infrastructure',
      title: 'Multi-Tenant Workflow System',
      desc: 'Scalable automation platform handling multi-region data sync, automated failovers, and low-latency API gateways.',
      tags: ['Cloud', 'DevOps', 'GraphQL'],
    },
  ]

  return (
    <section id="portfolio" className="py-20 bg-white border-t border-navy-100/80 overflow-hidden">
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
            <FolderGit2 className="w-3.5 h-3.5 text-primary-500" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Case Studies & Products
          </h2>
          <p className="mt-4 text-navy-600">
            A selection of software systems and platforms delivered for high-growth teams.
          </p>
        </motion.div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-navy-100 hover:border-primary-300/80 overflow-hidden bg-white hover:shadow-soft-lg hover:shadow-primary-500/10 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Card Top Preview Graphic with Zoom & Overlay */}
              <div className="relative h-56 sm:h-64 bg-gradient-to-tr from-navy-900 via-navy-800 to-primary-900/90 overflow-hidden flex items-center justify-center p-6">
                
                {/* Visual Graphic Content */}
                <div className="w-full h-full rounded-xl bg-navy-950/80 border border-white/10 p-4 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[10px] font-mono text-primary-300 bg-primary-950/80 px-2 py-0.5 rounded border border-primary-800/40">
                      v2.4-prod
                    </span>
                  </div>

                  <div className="space-y-2 py-2">
                    <div className="h-2 w-3/4 bg-navy-700/80 rounded" />
                    <div className="h-2 w-1/2 bg-primary-500/60 rounded" />
                    <div className="h-2 w-2/3 bg-navy-700/60 rounded" />
                  </div>

                  <div className="flex items-center gap-2">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="text-[10px] text-navy-300 bg-navy-800/80 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Smooth Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6 pointer-events-none">
                  <span className="text-xs font-semibold text-white/90">View Project Specs</span>
                  <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Card Bottom Body */}
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary-500 uppercase tracking-wider">
                    {proj.category}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-navy-50 group-hover:bg-primary-50 flex items-center justify-center text-navy-400 group-hover:text-primary-600 transition-colors">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-navy-950 mt-2 mb-2 group-hover:text-primary-600 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-navy-600 leading-relaxed">
                  {proj.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
