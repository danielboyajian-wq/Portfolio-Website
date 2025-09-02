"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function About() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Large profile image with text overlay */}
        <motion.div
          className="relative inline-block"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main profile image - larger size */}
          <motion.div 
            className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] rounded-full overflow-hidden group cursor-pointer mx-auto"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#89CFF0]/0 via-[#89CFF0]/20 to-[#89CFF0]/0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            
            {/* Image */}
            <motion.div
              className="relative w-full h-full"
              whileHover={{ rotate: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Image
                src="/1.png"
                alt="Daniel - eCommerce Strategist"
                fill
                className="object-cover rounded-full border-4 border-white/20 shadow-2xl"
                sizes="(max-width: 768px) 320px, (max-width: 1024px) 384px, 448px"
                priority
              />
            </motion.div>
            
            {/* Text overlay on bottom portion */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 via-black/60 to-transparent rounded-b-full flex items-end justify-center pb-8">
              <TypewriterParagraph
                text="I help CPG brands achieve scalable, profitable growth through high-impact creative testing and strategic ad optimization across Meta, Google, and TikTok."
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function TypewriterParagraph({ text }: { text: string }) {
  const words = text.split(" ")

  return (
    <div className="relative px-6">
      <div className="text-sm md:text-base lg:text-lg leading-relaxed text-white font-medium tracking-wide text-center">
        {words.map((word, index) => {
          const isKeyword = ['help', 'CPG', 'scalable', 'profitable', 'growth', 'creative', 'testing', 'Meta', 'Google', 'TikTok'].includes(word.replace(/[.,!]/g, ''))
          
          return (
            <motion.span
              key={index}
              className={`inline-block mr-[0.35rem] ${
                isKeyword 
                  ? 'text-[#89CFF0] font-semibold' 
                  : ''
              }`}
              initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              }}
              transition={{
                duration: 0.4,
                delay: index * (1.0 / words.length),
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              {word}
            </motion.span>
          )
        })}
      </div>
    </div>
  )
}