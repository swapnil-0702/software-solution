import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import ServiceShowcase from '../components/ServiceShowcase'
import Portfolio from '../components/Portfolio'
import Industries from '../components/Industries'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD] text-navy-950 font-sans overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <ServiceShowcase />
        <Portfolio />
        <Industries />
        <WhyChooseUs />
        <Process />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
