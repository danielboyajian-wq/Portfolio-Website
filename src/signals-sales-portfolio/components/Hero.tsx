"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDownIcon } from "@heroicons/react/24/outline"
import { BackgroundPathsLayer } from "@/components/ui/background-paths"

export default function Hero() {
  const [animationComplete, setAnimationComplete] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimationComplete(true), 500)
    const loadTimer = setTimeout(() => setIsLoaded(true), 100)
    return () => {
      clearTimeout(timer)
      clearTimeout(loadTimer)
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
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

  const textVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.98
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
      {/* Background layer behind hero content */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <BackgroundPathsLayer />
      </motion.div>

      {/* Main Headline */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            className="relative z-10 w-full max-w-5xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="relative rounded-3xl bg-black/50 dark:bg-black/50 backdrop-blur-2xl shadow-2xl px-6 py-10 md:px-12 md:py-14"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.01,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Soft glow behind the title */}
              <motion.div 
                className="pointer-events-none absolute left-1/2 top-10 -z-10 h-56 w-[70%] -translate-x-1/2 rounded-full bg-[#89CFF0]/25 blur-3xl"
                animate={{ 
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />

              <motion.div 
                className="flex justify-center mb-6"
                variants={itemVariants}
              >
                <motion.span 
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/70 px-3 py-1 text-xs md:text-sm text-foreground/70"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.9)"
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span 
                    className="size-1.5 rounded-full bg-[#89CFF0]"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                  Performance marketing
                </motion.span>
              </motion.div>

              <motion.h1 
                className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-center leading-tight text-white"
                variants={textVariants}
              >
                I turn
                <span className="relative mx-2 inline-block">
                  <motion.span
                    className="text-transparent bg-clip-text bg-gradient-to-r from-[#89CFF0] to-[#3BA3DA]"
                    style={{ backgroundSize: "200% 200%" }}
                    initial={{ y: 4, opacity: 0.95 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    signals
                  </motion.span>
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 mx-auto h-1 w-8/12 rounded-full bg-gradient-to-r from-[#89CFF0]/60 via-[#3BA3DA]/80 to-[#89CFF0]/60 blur-[1px]"
                    initial={{ scaleX: 0.6, opacity: 0.7 }}
                    animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                </span>
                into
                <span className="relative ml-2 inline-block">
                  <motion.span
                    className="text-transparent bg-clip-text bg-gradient-to-r from-[#3BA3DA] to-[#89CFF0]"
                    style={{ backgroundSize: "200% 200%" }}
                    initial={{ y: 4, opacity: 0.95 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"],
                    }}
                    transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    sales
                  </motion.span>
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 mx-auto h-1 w-8/12 rounded-full bg-gradient-to-r from-[#3BA3DA]/80 via-[#89CFF0]/60 to-[#3BA3DA]/80 blur-[1px]"
                    initial={{ scaleX: 0.6, opacity: 0.7 }}
                    animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                </span>
              </motion.h1>

              <motion.div 
                className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                variants={itemVariants}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />

              <motion.p 
                className="mt-6 text-base sm:text-lg md:text-xl text-white/85 max-w-3xl mx-auto text-center leading-relaxed"
                variants={textVariants}
              >
                Performance marketing specialist focused on data-driven growth and conversion optimization
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Cue */}
      <AnimatePresence>
        {animationComplete && (
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <ChevronDownIcon className="w-6 h-6 text-muted-foreground scroll-cue" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
