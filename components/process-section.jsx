"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Lightbulb, Target, Rocket, BarChart } from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "Discovery",
    description:
      "We dive deep into your business goals, target audience, and competitive landscape to create a strategic foundation.",
  },
  {
    icon: Target,
    title: "Strategy",
    description:
      "Our team develops a comprehensive roadmap with clear milestones, KPIs, and actionable tactics tailored to your needs.",
  },
  {
    icon: Rocket,
    title: "Execution",
    description:
      "We bring your vision to life with precision, leveraging cutting-edge technology and creative excellence.",
  },
  {
    icon: BarChart,
    title: "Optimization",
    description: "Continuous monitoring and data-driven refinements ensure maximum performance and sustained growth.",
  },
]

export function ProcessSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diagonal" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="80" stroke="currentColor" className="text-primary" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Our Proven <span className="text-primary">Process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A systematic approach that transforms ideas into impactful digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2 z-0" />
              )}

              <div className="glass-effect rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                    <step.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary/30 mb-2">0{index + 1}</div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
