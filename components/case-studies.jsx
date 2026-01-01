"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ExternalLink, TrendingUp } from "lucide-react"
import { Button } from "./ui/button"

const cases = [
  {
    title: "E-Commerce Revolution",
    client: "Fashion Retailer",
    metric: "350%",
    metricLabel: "Revenue Increase",
    description: "Complete Shopify rebuild with conversion-optimized UX and integrated marketing automation",
    image: "/modern-ecommerce-fashion-store-interface.jpg",
    tags: ["Shopify", "SEO", "Meta Ads"],
  },
  {
    title: "SaaS Platform Launch",
    client: "Tech Startup",
    metric: "10K+",
    metricLabel: "Users in 6 Months",
    description: "Next.js application with advanced analytics dashboard and seamless payment integration",
    image: "/modern-saas-dashboard-analytics-interface.jpg",
    tags: ["Next.js", "React", "Google Ads"],
  },
  {
    title: "Brand Social Domination",
    client: "Food & Beverage",
    metric: "5M+",
    metricLabel: "Monthly Reach",
    description: "Viral social media campaigns with data-driven content strategy and influencer partnerships",
    image: "/social-media-marketing-content-grid.jpg",
    tags: ["Social Media", "Content", "Reels"],
  },
]

export function CaseStudies() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Success <span className="text-primary">Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from real clients who trusted us with their digital transformation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={caseStudy.image || "/placeholder.svg"}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {caseStudy.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-full text-xs font-medium glass-effect">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-foreground">{caseStudy.title}</h3>
                    <p className="text-sm text-muted-foreground">{caseStudy.client}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary flex items-center gap-1">
                      <TrendingUp size={20} />
                      {caseStudy.metric}
                    </div>
                    <div className="text-xs text-muted-foreground">{caseStudy.metricLabel}</div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{caseStudy.description}</p>

                <Button variant="ghost" className="w-full group/btn hover:bg-primary/10">
                  View Case Study
                  <ExternalLink
                    size={16}
                    className="ml-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                  />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
