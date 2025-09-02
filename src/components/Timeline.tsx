"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface TimelineStepProps {
  title: string
  description: string
  index: number
  hasMounted: boolean
}

const TimelineStep = ({ title, description, index, hasMounted }: TimelineStepProps) => {
  return (
    <motion.li
      className="group relative"
      initial={{ opacity: 0, y: 20 }}
      animate={hasMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ 
        duration: 0.5, 
        delay: hasMounted ? index * 0.1 : 0,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-4 p-6 rounded-lg transition-colors duration-200 group-hover:bg-muted/50">
        {/* Minimal step number */}
        <div className="flex-shrink-0">
          <span className="inline-flex items-center justify-center w-8 h-8 text-sm font-medium text-primary bg-primary/10 rounded-full">
            {index + 1}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-3 transition-colors duration-200 group-hover:text-primary">
            {title}
          </h3>
          <p className="font-sans text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.li>
  )
}

interface TimelineData {
  title: string
  description: string
}

interface TimelineProps {
  data: TimelineData[]
  title?: string
  subtitle?: string
  className?: string
}

export default function Timeline({ 
  data, 
  title = "My Process", 
  subtitle = "A systematic approach to scaling your business through data-driven optimization",
  className = ""
}: TimelineProps) {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return (
    <section className={`py-20 ${className}`} aria-label="Timeline">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={hasMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: hasMounted ? 0.1 : 0 }}
        >
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-3">
            {title}
          </h2>
          <p className="font-sans text-muted-foreground text-base max-w-xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Timeline Steps */}
        <ul className="space-y-16">
          {data.map((step, index) => (
            <TimelineStep
              key={index}
              title={step.title}
              description={step.description}
              index={index}
              hasMounted={hasMounted}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
