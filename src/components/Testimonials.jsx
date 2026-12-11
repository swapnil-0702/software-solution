import React from 'react'
import { MessageSquareQuote } from 'lucide-react'

export default function Testimonials() {
  return (
    <section className="py-20 bg-white border-t border-navy-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-50 text-navy-600 text-xs font-semibold uppercase tracking-wider mb-4 border border-navy-200/60">
            <MessageSquareQuote className="w-3.5 h-3.5 text-primary-500" />
            <span>Client Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Trusted by Builders & Founders
          </h2>
          <p className="mt-4 text-navy-600">
            Hear from clients and engineering partners about their experience working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[1, 2].map((id) => (
            <div key={id} className="p-8 rounded-3xl bg-navy-50/40 border border-navy-100 shadow-soft">
              <p className="text-navy-700 text-base italic leading-relaxed mb-6">
                "Maruti Bandgar and the team delivered an exceptional, performant software product that exceeded our expectations in quality and timeliness."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-200 flex items-center justify-center font-bold text-primary-700 text-sm">
                  C{id}
                </div>
                <div>
                  <h4 className="font-bold text-navy-950 text-sm">Client Partner {id}</h4>
                  <p className="text-xs text-navy-500">Tech Lead & Founder</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
