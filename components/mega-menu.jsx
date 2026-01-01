"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Code, Search, Share2 } from "lucide-react"

const services = [
  {
    category: "Web Development",
    icon: Code,
    items: [
      { name: "Next.js", description: "Modern React framework" },
      { name: "React.js", description: "Component-based UI" },
      { name: "WordPress", description: "CMS solutions" },
      { name: "Shopify", description: "E-commerce stores" },
      { name: "Custom Web Apps", description: "Tailored solutions" },
    ],
  },
  {
    category: "SEO & Ads",
    icon: Search,
    items: [
      { name: "SEO", description: "On-Page & Off-Page" },
      { name: "Technical SEO", description: "Performance optimization" },
      { name: "Google Ads", description: "PPC campaigns" },
      { name: "Meta Ads", description: "Facebook & Instagram" },
    ],
  },
  {
    category: "Social Media Marketing",
    icon: Share2,
    items: [
      { name: "Content Strategy", description: "Strategic planning" },
      { name: "Reels & Videos", description: "Short-form content" },
      { name: "Social Management", description: "Community building" },
      { name: "Brand Growth", description: "Organic & paid" },
    ],
  },
]

export function MegaMenu({ mobile }) {
  const [isOpen, setIsOpen] = useState(false)

  if (mobile) {
    return (
      <div className="space-y-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
        >
          Services
          <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pl-4 pt-2">
                {services.map((service) => (
                  <div key={service.category} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <service.icon size={16} className="text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">{service.category}</h4>
                    </div>
                    <div className="space-y-1 pl-6">
                      {service.items.map((item) => (
                        <a
                          key={item.name}
                          href="#"
                          className="block text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
        Services
        <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-[800px] -translate-x-1/3"
          >
            <div className="glass-effect rounded-xl p-6 shadow-2xl">
              <div className="grid grid-cols-3 gap-6">
                {services.map((service) => (
                  <div key={service.category} className="space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-border">
                      <service.icon size={18} className="text-primary" />
                      <h3 className="text-sm font-semibold text-foreground">{service.category}</h3>
                    </div>
                    <div className="space-y-2">
                      {service.items.map((item) => (
                        <a key={item.name} href="#" className="block group">
                          <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {item.name}
                          </div>
                          <div className="text-xs text-muted-foreground">{item.description}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
