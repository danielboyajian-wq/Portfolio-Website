"use client"

import { Linkedin, Instagram, Mail, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Footer({ className }: { className?: string }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  }

  return (
    <footer className={`relative overflow-hidden bg-white ${className || ''}`}>
      {/* Footer Content - Above the name */}
      <div className="border-b border-gray-200 bg-white">
        <motion.div 
          className="max-w-7xl mx-auto py-16 px-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Contact Info */}
            <motion.div 
              className="space-y-4"
              variants={itemVariants}
            >
              <motion.h3 
                className="text-lg font-semibold text-slate-900 mb-4"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Get In Touch
              </motion.h3>
              <motion.div 
                className="flex items-center space-x-3 text-slate-600 hover:text-blue-600 transition-colors"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Mail className="w-5 h-5" />
                <a href="mailto:daniel@adcrunchdigital.com" className="hover:underline">
                  daniel@adcrunchdigital.com
                </a>
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              className="space-y-4"
              variants={itemVariants}
            >
              <motion.h3 
                className="text-lg font-semibold text-slate-900 mb-4"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Quick Links
              </motion.h3>
              <div className="space-y-2">
                {[
                  { name: "Services", id: "services" },
                  { name: "Process", id: "timeline" },
                  { name: "Success Stories", id: "success-stories" }
                ].map((link, index) => (
                  <motion.button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="block text-slate-600 hover:text-blue-600 transition-colors text-left hover:underline"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    {link.name}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="space-y-4"
              variants={itemVariants}
            >
              <motion.h3 
                className="text-lg font-semibold text-slate-900 mb-4"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Connect
              </motion.h3>
              <div className="flex space-x-4">
                <motion.a
                  href="https://www.linkedin.com/in/daniel-boyajian-08a8a6221/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  whileHover={{ 
                    scale: 1.1,
                    y: -2,
                    boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/daniel.boyajiann/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
                  whileHover={{ 
                    scale: 1.1,
                    y: -2,
                    boxShadow: "0 10px 25px -5px rgba(168, 85, 247, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Name Section - At the bottom */}
      <motion.div 
        className="relative py-32 px-6 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-900"
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              Daniel Boyajian
            </motion.h1>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  )
}
