"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Shield, Zap, Users, TrendingUp, Clock, Award } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "Bank-level encryption and compliance standards protect your data",
  },
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    description: "Agile methodology ensures rapid deployment without compromising quality",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Your own account manager and specialist team at your service",
  },
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    description: "500+ successful projects with measurable business impact",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock technical support and strategic consultation",
  },
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Award-winning agency with certified digital marketing experts",
  },
]

export function WhyChooseUs() {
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
            Why Choose <span className="text-primary">Elevate Digital</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Partner with a digital agency that combines technical excellence with creative innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <reason.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-foreground">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
