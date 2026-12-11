import React from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  ArrowUpRight, 
  TrendingUp, 
  Smartphone, 
  Globe, 
  CheckCircle2, 
  Zap, 
  Users, 
  BarChart3 
} from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-20 lg:py-28 bg-[#FCFCFD] overflow-hidden border-t border-navy-100/80">
      
      {/* Subtle Background Radial Decorative Elements with gentle breathing animation */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-0 right-10 w-96 h-96 bg-primary-300/10 rounded-full blur-2xl pointer-events-none -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-10 left-10 w-72 h-72 bg-navy-200/20 rounded-full blur-2xl pointer-events-none -z-10"
      />

      {/* Subtle Circular Wireframe Graphic */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full border border-primary-500/10 pointer-events-none -z-10 hidden lg:block" />
      <div className="absolute right-[-50px] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-primary-500/10 pointer-events-none -z-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: Typography & Contact Cards ================= */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Main Headline */}
            <div className="space-y-1">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy-950 tracking-tight leading-[1.1]">
                Have an idea?
              </h2>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy-700 tracking-tight leading-[1.1]">
                Let&apos;s turn it into
              </h3>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-primary-500 tracking-tight leading-[1.1]">
                digital reality.
              </h3>
            </div>

            {/* Subtitle Description */}
            <p className="mt-6 text-base sm:text-lg text-navy-600 leading-relaxed font-normal max-w-xl">
              Whether you need a powerful mobile app, a high-performance website, a scalable web application or custom business software, we&apos;ll help you turn your business requirement into a product people actually want to use.
            </p>

            {/* Contact Cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              
              {/* Email Card */}
              <motion.a
                href="mailto:marutibandgar12@gmail.com"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative p-5 rounded-2xl bg-white border border-navy-200/80 shadow-soft hover:border-primary-400 hover:shadow-soft-lg transition-all duration-300 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-navy-400 tracking-wider uppercase block">
                      EMAIL US
                    </span>
                    <span className="text-sm font-bold text-navy-950 group-hover:text-primary-600 transition-colors truncate block">
                      marutibandgar12@gmail.com
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-navy-50 flex items-center justify-center text-navy-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-all shrink-0">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </motion.a>

              {/* Phone Card */}
              <motion.a
                href="tel:9767695600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative p-5 rounded-2xl bg-white border border-navy-200/80 shadow-soft hover:border-primary-400 hover:shadow-soft-lg transition-all duration-300 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-navy-400 tracking-wider uppercase block">
                      CALL US
                    </span>
                    <span className="text-sm sm:text-base font-bold text-navy-950 group-hover:text-primary-600 transition-colors truncate block">
                      9767695600
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-navy-50 flex items-center justify-center text-navy-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-all shrink-0">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </motion.a>

            </div>
          </motion.div>


          {/* ================= RIGHT COLUMN: Software Product Visual ================= */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center lg:justify-end mt-6 lg:mt-0"
          >
            <div className="relative w-full max-w-[520px] aspect-[4/3] sm:aspect-auto sm:h-[480px] flex items-center justify-center">

              {/* 1. Background Web Dashboard Panel */}
              <motion.div 
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-2 left-0 sm:left-4 w-[85%] sm:w-[380px] bg-white rounded-3xl border border-navy-100 shadow-soft-lg p-5 z-0"
              >
                {/* Browser Top Controls */}
                <div className="flex items-center justify-between pb-3 border-b border-navy-100/80 mb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-navy-400 bg-navy-50 px-2 py-0.5 rounded-md">analytics.app/live</span>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-navy-50/60 border border-navy-100">
                    <span className="text-[10px] font-semibold text-navy-500 uppercase tracking-wider block">Total Revenue</span>
                    <span className="text-lg font-extrabold text-navy-950 mt-0.5 block">$84,250</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
                      <TrendingUp className="w-3 h-3" /> +28.4%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-navy-50/60 border border-navy-100">
                    <span className="text-[10px] font-semibold text-navy-500 uppercase tracking-wider block">Active Users</span>
                    <span className="text-lg font-extrabold text-navy-950 mt-0.5 block">14.8k</span>
                    <span className="text-[10px] text-primary-600 font-bold flex items-center gap-0.5 mt-0.5">
                      <Users className="w-3 h-3" /> +12.1%
                    </span>
                  </div>
                </div>

                {/* SVG Curve Chart */}
                <div className="h-20 w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 300 80" fill="none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="ctaChartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0062FF" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#0062FF" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 65 C 50 50, 90 20, 150 35 C 210 50, 250 10, 300 20 L 300 80 L 0 80 Z"
                      fill="url(#ctaChartGradient)"
                    />
                    <path
                      d="M0 65 C 50 50, 90 20, 150 35 C 210 50, 250 10, 300 20"
                      stroke="#0062FF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </motion.div>


              {/* 2. Front Foreground Smartphone UI Device */}
              <motion.div 
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="relative right-[-15px] sm:right-[-25px] top-6 w-[230px] sm:w-[260px] bg-navy-950 rounded-[2.2rem] p-3 border-4 border-navy-800 shadow-2xl z-10"
              >
                {/* Phone Speaker / Dynamic Island */}
                <div className="w-20 h-4 bg-navy-900 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-navy-950 mr-2" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-600/60" />
                </div>

                {/* Smartphone Screen Canvas */}
                <div className="bg-white rounded-2xl p-3.5 space-y-3">
                  
                  {/* Phone Header */}
                  <div className="flex items-center justify-between pb-1.5 border-b border-navy-100">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-md bg-primary-500 flex items-center justify-center text-white">
                        <Zap className="w-3 h-3" />
                      </div>
                      <span className="text-xs font-bold text-navy-950">App Metrics</span>
                    </div>
                    <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Live</span>
                  </div>

                  {/* Primary Blue Analytics Card */}
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-500 text-white shadow-soft">
                    <span className="text-[10px] text-primary-100 font-medium block">Monthly Growth</span>
                    <span className="text-xl font-extrabold block mt-0.5">+148.5%</span>
                    <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-between text-[9px] text-white/90">
                      <span>Orders: 3,420</span>
                      <span>Target: Met</span>
                    </div>
                  </div>

                  {/* Mini Activity Items */}
                  <div className="space-y-1.5">
                    <div className="p-2 rounded-lg bg-navy-50/80 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="font-semibold text-navy-900">Cloud Sync</span>
                      </div>
                      <span className="text-navy-500 font-mono text-[9px]">99.9%</span>
                    </div>

                    <div className="p-2 rounded-lg bg-navy-50/80 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                        <span className="font-semibold text-navy-900">API Response</span>
                      </div>
                      <span className="text-navy-500 font-mono text-[9px]">16ms</span>
                    </div>
                  </div>

                </div>
              </motion.div>


              {/* 3. Floating Badge: WEB APPLICATION */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 right-0 sm:right-6 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-navy-100 shadow-soft-lg z-20 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-navy-950 uppercase tracking-wide block">
                    WEB APPLICATION
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" /> High Performance
                  </span>
                </div>
              </motion.div>


              {/* 4. Floating Badge: MOBILE APP */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -bottom-4 left-2 sm:left-6 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-navy-100 shadow-soft-lg z-20 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-navy-950 text-white flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-primary-400" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-navy-950 uppercase tracking-wide block">
                    MOBILE APP
                  </span>
                  <span className="text-[10px] font-medium text-navy-500">
                    iOS & Android Native
                  </span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
