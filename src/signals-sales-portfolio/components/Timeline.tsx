"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"

interface TimelineStepProps {
  title: string
  description: string
  index: number
  hasMounted: boolean
}

const TimelineStep = ({ title, description, index, hasMounted }: TimelineStepProps) => {
  const stepRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    if (!hasMounted || !stepRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(stepRef.current)

    return () => observer.disconnect()
  }, [hasMounted])

  return (
    <motion.div
      ref={stepRef}
      className="relative flex items-start gap-8 md:gap-12"
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={hasMounted && isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.95 }}
      transition={{ 
        duration: 0.8, 
        delay: hasMounted ? index * 0.2 : 0,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      {/* Step Number */}
      <motion.div 
        className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center relative z-10"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.span 
          className="font-heading font-bold text-lg md:text-xl text-slate-700"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={hasMounted && isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ delay: hasMounted ? index * 0.2 + 0.3 : 0, duration: 0.4 }}
        >
          {index + 1}
        </motion.span>
      </motion.div>

      {/* Content */}
      <motion.div 
        className="flex-1 pt-2"
        initial={{ x: -20, opacity: 0 }}
        animate={hasMounted && isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
        transition={{ 
          delay: hasMounted ? index * 0.2 + 0.1 : 0, 
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        <motion.h3 
          className="font-heading font-bold text-xl md:text-2xl text-slate-900 mb-3"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.h3>
        <motion.p 
          className="text-slate-600 leading-relaxed text-base md:text-lg"
          initial={{ opacity: 0 }}
          animate={hasMounted && isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ 
            delay: hasMounted ? index * 0.2 + 0.4 : 0, 
            duration: 0.5 
          }}
        >
          {description}
        </motion.p>
      </motion.div>
    </motion.div>
  )
}

const ProgressLine = ({ hasMounted }: { hasMounted: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [progressHeight, setProgressHeight] = useState(0)

  useEffect(() => {
    if (!hasMounted || !containerRef.current || !progressRef.current) return

    const updateProgress = () => {
      if (!containerRef.current || !progressRef.current) return

      const container = containerRef.current
      const progress = progressRef.current
      
      const containerRect = container.getBoundingClientRect()
      const containerTop = containerRect.top
      const containerHeight = containerRect.height
      const windowHeight = window.innerHeight
      
      // Calculate how much of the container is visible
      const visibleHeight = Math.min(windowHeight, containerTop + containerHeight) - Math.max(0, containerTop)
      const progressPercentage = Math.max(0, Math.min(1, visibleHeight / containerHeight))
      
      setProgressHeight(progressPercentage * 100)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress)
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [hasMounted])

  return (
    <div ref={containerRef} className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-slate-200">
      <motion.div
        ref={progressRef}
        className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 to-indigo-600 origin-top"
        style={{ height: `${progressHeight}%` }}
        initial={{ scaleY: 0 }}
        animate={hasMounted ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Animated glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-blue-400/50 to-indigo-500/50 blur-sm"
          animate={{ 
            opacity: [0.3, 0.7, 0.3],
            scaleY: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
      </motion.div>
    </div>
  )
}

const timelineData = [
  {
    title: "Hook Discovery",
    description: "I launch 40–50 hooks across unique angles and USPs in CTR campaigns to quickly uncover which messages capture attention and drive engagement."
  },
  {
    title: "Conversion Validation", 
    description: "Winning hooks graduate into conversion campaigns, where we test them across creatives to pinpoint the combinations that drive the highest purchase volume."
  },
  {
    title: "Offer & Landing Page Optimization",
    description: "If AOV is limiting scale, we refine the offer and optimize landing pages to increase average order value and maximize long-term customer value."
  },
  {
    title: "Retargeting & Scalable Growth",
    description: "With a strong foundation in place, we scale through structured campaign frameworks, diversified audiences, and optimized offers to achieve sustainable growth."
  }
]

export default function Timeline() {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={hasMounted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.8, delay: hasMounted ? 0.1 : 0, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h2 
            className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            The Winning Workflow
          </motion.h2>
          <motion.p 
            className="text-slate-600 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={hasMounted ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: hasMounted ? 0.3 : 0, duration: 0.6 }}
          >
            A systematic approach to scaling your business through data-driven optimization
          </motion.p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Progress Line */}
          <ProgressLine hasMounted={hasMounted} />
          
          {/* Timeline Steps */}
          <div className="space-y-16 md:space-y-20">
            {timelineData.map((step, index) => (
              <TimelineStep
                key={index}
                title={step.title}
                description={step.description}
                index={index}
                hasMounted={hasMounted}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
