"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechVision",
    content:
      "Elevate Digital transformed our online presence completely. The Next.js application they built is blazing fast and our conversions increased by 200% in just 3 months.",
    rating: 5,
    image: "/professional-businesswoman-headshot.png",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director, GrowthLab",
    content:
      "Their SEO and paid ads expertise is unmatched. We went from page 3 to dominating the first page for our key terms. ROI has been exceptional.",
    rating: 5,
    image: "/professional-businessman-headshot.png",
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, Style Boutique",
    content:
      "The social media campaigns they created went viral beyond our expectations. Our Instagram following grew 10x and sales skyrocketed. Absolutely phenomenal work!",
    rating: 5,
    image: "/professional-woman-entrepreneur-headshot.png",
  },
]

export function Testimonials() {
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
            What Our Clients <span className="text-primary">Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from businesses we've helped grow
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 relative"
            >
              <Quote size={40} className="text-primary/20 absolute top-6 right-6" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
