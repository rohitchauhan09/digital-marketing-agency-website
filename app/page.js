"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { CaseStudies } from "@/components/case-studies"
import { Testimonials } from "@/components/testimonials"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <WhyChooseUs />
      <CaseStudies />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  )
}
