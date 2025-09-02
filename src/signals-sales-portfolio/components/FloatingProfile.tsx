"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export default function FloatingProfile() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section (roughly 100vh)
      const scrollY = window.scrollY
      const shouldShow = scrollY > window.innerHeight * 0.5
      setIsVisible(shouldShow)
    }

    // Use passive listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial position

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const containerVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8, 
      y: 20,
      rotate: -5
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      rotate: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      y: 20,
      rotate: 5,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  }

  const tooltipVariants = {
    hidden: { 
      opacity: 0, 
      y: 10, 
      scale: 0.95,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      y: 10, 
      scale: 0.95,
      rotateX: -15,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-40 pointer-events-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Thought Bubble Tooltip */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="absolute bottom-full right-0 mb-6 w-80 pointer-events-none"
                variants={tooltipVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* White thought bubble container */}
                <motion.div 
                  className="bg-white text-gray-800 p-5 rounded-3xl shadow-2xl border border-gray-200/50 relative"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-sm leading-relaxed">
                    <span className="block mb-2 font-semibold text-[#2563EB] text-base">Daniel here!</span>
                    I help CPG brands achieve scalable, profitable growth through high-impact creative testing and strategic ad optimization across{" "}
                    <span className="text-[#2563EB] font-medium">Meta</span>,{" "}
                    <span className="text-[#2563EB] font-medium">Google</span>, and{" "}
                    <span className="text-[#2563EB] font-medium">TikTok</span>.
                  </div>
                  
                  {/* Thought bubble tail - larger and more rounded */}
                  <motion.div 
                    className="absolute top-full right-6 -mt-2"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.2 }}
                  >
                    <div className="w-4 h-4 bg-white border-r border-b border-gray-200/50 transform rotate-45 rounded-br-md"></div>
                  </motion.div>
                  
                  {/* Small thought bubble circles */}
                  <motion.div 
                    className="absolute top-full right-8 mt-2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.2 }}
                  >
                    <div className="w-3 h-3 bg-white rounded-full border border-gray-200/50 shadow-sm"></div>
                  </motion.div>
                  <motion.div 
                    className="absolute top-full right-10 mt-4"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full border border-gray-200/50 shadow-sm"></div>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Profile Image */}
          <motion.div
            className="relative w-16 h-16 md:w-20 md:h-20 cursor-pointer group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ 
              scale: 0.95,
              transition: { duration: 0.1 }
            }}
          >
            {/* Enhanced glow effect */}
            <motion.div 
              className="absolute inset-0 bg-[#2563EB]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0, 0.3, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1
              }}
            />
            
            {/* Image container */}
            <motion.div 
              className="relative w-full h-full rounded-full overflow-hidden border-3 border-white/20 shadow-xl bg-white"
              whileHover={{ 
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/1.png"
                alt="Daniel - eCommerce Strategist"
                fill
                className="object-cover"
                sizes="80px"
              />
              
              {/* Subtle overlay on hover */}
              <motion.div 
                className={`absolute inset-0 bg-[#2563EB]/10 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                initial={{ scale: 0.8 }}
                animate={isHovered ? { scale: 1 } : { scale: 0.8 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            {/* Online indicator */}
            <motion.div 
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full shadow-sm"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <div className="w-full h-full bg-green-400 rounded-full animate-pulse"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}