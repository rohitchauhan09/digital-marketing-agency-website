"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Code2, Search, Share2, ArrowRight } from "lucide-react"
import { Button } from "./ui/button"

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Build lightning-fast, scalable web applications with Next.js, React, WordPress, and Shopify. Custom solutions tailored to your business needs.",
    features: ["Next.js Development", "React.js Applications", "E-commerce Solutions", "Custom Web Apps"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Search,
    title: "SEO & Paid Ads",
    description:
      "Dominate search rankings and maximize ROI with comprehensive SEO strategies and high-converting Google and Meta ad campaigns.",
    features: ["Technical SEO", "On-Page Optimization", "Google Ads", "Meta Advertising"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Grow your brand with engaging content strategies, viral reels, and data-driven social media management across all platforms.",
    features: ["Content Strategy", "Reels & Video Production", "Social Management", "Brand Growth"],
    color: "from-orange-500 to-red-500",
  },
]

export function ServicesSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Core Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital solutions designed to accelerate your business growth and market dominance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="glass-effect rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 group"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <service.icon size={32} className="text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button variant="ghost" className="w-full group/btn hover:bg-primary/10">
                Learn More
                <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
