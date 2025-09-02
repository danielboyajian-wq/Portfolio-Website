"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { 
  Target, 
  Palette, 
  TrendingUp, 
  FileText,
  type LucideIcon 
} from "lucide-react"

interface Service {
  title: string
  category: string
  categoryEmoji: string
  icon: LucideIcon
}

const services: Service[] = [
  { 
    title: "Paid Media Buying & Optimization", 
    category: "Strategy",
    categoryEmoji: "🎯",
    icon: Target
  },
  { 
    title: "Creative Strategy & Management", 
    category: "Creative",
    categoryEmoji: "🎨", 
    icon: Palette
  },
  { 
    title: "E-commerce Growth Strategy", 
    category: "Growth",
    categoryEmoji: "📈",
    icon: TrendingUp
  },
  { 
    title: "Landing Page & Offer Consulting", 
    category: "Consulting",
    categoryEmoji: "📄",
    icon: FileText
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

export default function Services() {
  return (
    <section className="pt-32 pb-24 px-6 bg-white relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="w-full h-48 relative z-10"
            >
              {/* Complete hover area coverage - no gaps */}
              <motion.div
                className="group w-full h-full rounded-2xl bg-white border border-gray-200 shadow-sm cursor-pointer relative overflow-hidden"
                whileHover={{ 
                  scale: 1.03,
                  y: -5,
                  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
                }}
                whileTap={{ 
                  scale: 0.98,
                  transition: { duration: 0.1 }
                }}
                style={{ 
                  // Ensure the entire area is interactive
                  position: 'relative',
                  zIndex: 10
                }}
              >
                {/* Enhanced hover effects - positioned behind content */}
                <motion.div 
                  className="absolute inset-0 rounded-2xl shadow-lg border-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Subtle glow effect on hover */}
                <motion.div 
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"
                  initial={{ scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* Inner content - positioned above hover effects */}
                <div className="relative z-10 p-6 h-full flex flex-col">
                  {/* Category badge */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Badge 
                        variant="outline" 
                        className="rounded-full border px-2.5 py-1 text-xs bg-white/80 dark:bg-slate-950/80 font-medium group-hover:bg-white group-hover:border-blue-300 transition-all duration-300 ease-out"
                      >
                        <motion.span 
                          className="mr-1"
                          animate={{ 
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            ease: "easeInOut",
                            delay: index * 0.5
                          }}
                        >
                          {service.categoryEmoji}
                        </motion.span>
                        {service.category}
                      </Badge>
                    </motion.div>
                    
                    {/* Icon */}
                    <motion.div
                      whileHover={{ 
                        rotate: 5,
                        scale: 1.1
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <service.icon className="w-5 h-5 text-slate-400 opacity-70 group-hover:opacity-100 group-hover:text-blue-500 transition-all duration-300 ease-out" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <div className="flex-1 flex items-center">
                    <motion.h3 
                      className="font-heading text-lg md:text-xl tracking-tight font-bold text-slate-900 dark:text-slate-100 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all duration-300 ease-out"
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {service.title}
                    </motion.h3>
                  </div>
                </div>

                {/* Subtle background pattern on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                  style={{
                    backgroundImage: `radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)`
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}