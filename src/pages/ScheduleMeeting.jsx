import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Layers, 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  AlertCircle 
} from 'lucide-react'

export default function ScheduleMeeting() {
  const navigate = useNavigate()

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
  })

  // Touched & Error States
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Field Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear field-specific error on typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }))
    }
    // Clear combined contact error if either email or mobile is typed
    if ((name === 'email' || name === 'mobileNumber') && errors.contactMethod) {
      setErrors((prev) => ({
        ...prev,
        contactMethod: null,
      }))
    }
  }

  // Validate Form
  const validate = () => {
    const newErrors = {}
    const trimmedName = formData.fullName.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMobile = formData.mobileNumber.trim()

    // 1. Full Name (Required)
    if (!trimmedName) {
      newErrors.fullName = 'Full Name is required.'
    } else if (trimmedName.length < 2) {
      newErrors.fullName = 'Please enter your real full name.'
    }

    // 2. Contact Method Requirement: At least one of Email or Mobile must be present
    if (!trimmedEmail && !trimmedMobile) {
      newErrors.contactMethod = 'Please provide at least one contact method (Email or Mobile Number).'
    }

    // 3. Email Format (When provided)
    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(trimmedEmail)) {
        newErrors.email = 'Please enter a valid email address (e.g. name@example.com).'
      }
    }

    // 4. Mobile Number Format (When provided)
    if (trimmedMobile) {
      // Allows numbers with optional +, spaces, dashes, brackets, min 7 to max 16 digits
      const cleanedPhone = trimmedMobile.replace(/[\s\-\(\)\.]/g, '')
      const phoneRegex = /^\+?[0-9]{7,15}$/
      if (!phoneRegex.test(cleanedPhone)) {
        newErrors.mobileNumber = 'Please enter a valid mobile number (7 to 15 digits).'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault()

    if (validate()) {
      // Keep submitted data in React state
      const submission = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim() || null,
        mobileNumber: formData.mobileNumber.trim() || null,
        submittedAt: new Date().toISOString(),
      }
      setSubmittedData(submission)
      setIsSubmitted(true)
    }
  }

  // Reset Form
  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      mobileNumber: '',
    })
    setErrors({})
    setSubmittedData(null)
    setIsSubmitted(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD] text-navy-950 font-sans relative overflow-x-hidden">
      
      {/* Background Radial Glow & Floating Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-glow pointer-events-none -z-10" />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl pointer-events-none -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-primary-300/15 rounded-full blur-3xl pointer-events-none -z-10"
      />

      {/* Top Header */}
      <header className="w-full bg-white/80 backdrop-blur-md border-b border-navy-100/70 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center text-white shadow-soft group-hover:shadow-electric transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <span className="ml-3 font-extrabold text-lg text-navy-950 tracking-tight hidden sm:inline-block">
              Maruti Bandgar <span className="text-primary-500">Software</span>
            </span>
          </Link>

          {/* Back to Home Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-navy-600 hover:text-primary-600 bg-navy-50 hover:bg-primary-50 border border-navy-200/60 transition-all shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Form & Success Content Area */}
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="w-full max-w-xl">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              /* ================= FORM CARD ================= */
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl border border-navy-200/80 shadow-soft-lg p-6 sm:p-10 relative overflow-hidden"
              >
                {/* Decorative Top Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-600 via-primary-400 to-primary-600" />

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-primary-200/60 shadow-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Direct Consultation</span>
                </div>

                {/* Page Title & Subtitle */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 tracking-tight leading-tight">
                  Let's Schedule a Meeting
                </h1>
                <p className="mt-3 text-sm sm:text-base text-navy-600 leading-relaxed font-normal">
                  Tell us how we can reach you, and we'll get back to you to arrange a meeting.
                </p>

                {/* Global Contact Method Warning Alert */}
                {errors.contactMethod && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-900 flex items-start gap-3 text-xs sm:text-sm font-medium"
                  >
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{errors.contactMethod}</span>
                  </motion.div>
                )}

                {/* Interactive Form */}
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  
                  {/* Field 1: Full Name (Required) */}
                  <div>
                    <label 
                      htmlFor="fullName"
                      className="flex items-center justify-between text-xs sm:text-sm font-bold text-navy-900 mb-2"
                    >
                      <span className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-primary-500" />
                        <span>Full Name</span>
                        <span className="text-red-500 font-bold">*</span>
                      </span>
                      <span className="text-[11px] font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
                        Required
                      </span>
                    </label>

                    <div className="relative">
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-3.5 rounded-2xl bg-navy-50/50 border text-sm text-navy-950 placeholder:text-navy-400 focus:bg-white focus:outline-none focus:ring-4 transition-all ${
                          errors.fullName
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-navy-200 focus:border-primary-500 focus:ring-primary-100'
                        }`}
                      />
                    </div>

                    {errors.fullName && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.fullName}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Field 2: Email (Optional) */}
                  <div>
                    <label 
                      htmlFor="email"
                      className="flex items-center justify-between text-xs sm:text-sm font-bold text-navy-900 mb-2"
                    >
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-primary-500" />
                        <span>Email</span>
                      </span>
                      <span className="text-[11px] font-semibold text-navy-400 bg-navy-100/70 px-2 py-0.5 rounded">
                        Optional
                      </span>
                    </label>

                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. john@company.com"
                        className={`w-full px-4 py-3.5 rounded-2xl bg-navy-50/50 border text-sm text-navy-950 placeholder:text-navy-400 focus:bg-white focus:outline-none focus:ring-4 transition-all ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-navy-200 focus:border-primary-500 focus:ring-primary-100'
                        }`}
                      />
                    </div>

                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Field 3: Mobile Number (Optional) */}
                  <div>
                    <label 
                      htmlFor="mobileNumber"
                      className="flex items-center justify-between text-xs sm:text-sm font-bold text-navy-900 mb-2"
                    >
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-primary-500" />
                        <span>Mobile Number</span>
                      </span>
                      <span className="text-[11px] font-semibold text-navy-400 bg-navy-100/70 px-2 py-0.5 rounded">
                        Optional
                      </span>
                    </label>

                    <div className="relative">
                      <input
                        type="tel"
                        id="mobileNumber"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-4 py-3.5 rounded-2xl bg-navy-50/50 border text-sm text-navy-950 placeholder:text-navy-400 focus:bg-white focus:outline-none focus:ring-4 transition-all ${
                          errors.mobileNumber
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-navy-200 focus:border-primary-500 focus:ring-primary-100'
                        }`}
                      />
                    </div>

                    {errors.mobileNumber && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.mobileNumber}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Privacy & Fast Response Notice */}
                  <div className="pt-1 flex items-center gap-2 text-xs text-navy-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Your contact information is strictly confidential and never shared.</span>
                  </div>

                  {/* Primary Submit Button: "Continue →" */}
                  <div className="pt-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold bg-primary-500 text-white hover:bg-primary-600 shadow-soft hover:shadow-electric transition-all cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>

                </form>
              </motion.div>
            ) : (
              /* ================= SUCCESS STATE CARD ================= */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl border border-navy-200/80 shadow-soft-lg p-6 sm:p-10 text-center relative overflow-hidden"
              >
                {/* Decorative Accent Background */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Animated Success Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-500 border border-emerald-200/70 mx-auto flex items-center justify-center mb-6 shadow-sm"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>

                {/* Success Title & Exact Message */}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                  Meeting Request Received!
                </h2>
                
                <p className="mt-4 text-base sm:text-lg text-navy-700 font-medium leading-relaxed max-w-md mx-auto">
                  Thank you! We'll contact you shortly to arrange your meeting.
                </p>

                {/* Summary Card of Submitted Info */}
                {submittedData && (
                  <div className="mt-8 p-5 rounded-2xl bg-navy-50/70 border border-navy-100 text-left space-y-3">
                    <div className="text-xs font-bold text-navy-400 uppercase tracking-wider">
                      Provided Information
                    </div>
                    
                    <div className="flex items-center justify-between text-xs sm:text-sm py-1 border-b border-navy-100/80">
                      <span className="text-navy-500 font-medium">Name:</span>
                      <span className="font-bold text-navy-950">{submittedData.fullName}</span>
                    </div>

                    {submittedData.email && (
                      <div className="flex items-center justify-between text-xs sm:text-sm py-1 border-b border-navy-100/80">
                        <span className="text-navy-500 font-medium">Email:</span>
                        <span className="font-bold text-navy-950">{submittedData.email}</span>
                      </div>
                    )}

                    {submittedData.mobileNumber && (
                      <div className="flex items-center justify-between text-xs sm:text-sm py-1">
                        <span className="text-navy-500 font-medium">Mobile:</span>
                        <span className="font-bold text-navy-950">{submittedData.mobileNumber}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Response Timeline Notice */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-navy-500">
                  <Clock className="w-4 h-4 text-primary-500" />
                  <span>Typical response time: within 2–4 business hours</span>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <motion.button
                    type="button"
                    onClick={() => navigate('/')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-primary-500 text-white hover:bg-primary-600 shadow-soft transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Home</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={handleReset}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-white text-navy-700 border border-navy-200 hover:bg-navy-50 transition-all"
                  >
                    <span>Submit Another Request</span>
                  </motion.button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>

      {/* Clean Bottom Footer */}
      <footer className="py-6 border-t border-navy-100 text-center text-xs text-navy-400">
        &copy; {new Date().getFullYear()} Maruti Bandgar Software Labs. All rights reserved.
      </footer>

    </div>
  )
}
