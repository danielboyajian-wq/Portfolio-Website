"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { XMarkIcon } from "@heroicons/react/24/outline"
import { GlowCard } from "@/components/ui/spotlight-card"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

interface KPI {
  label: string
  value: number
  suffix: string
  isDecrease?: boolean
  decimals?: number
}

const successStories = [
  {
    client: "DTC Skincare and Beauty Brand",
    headline: "229% ROAS Growth in 52 Days",
    summary: "I scaled this account from a 0.84 ROAS to a 2.77 in just 52 days",
    kpis: [
      { label: "Revenue", value: 36, suffix: "% ↑", decimals: 0 },
      { label: "CTR", value: 96.17, suffix: "% ↑", decimals: 2 },
      { label: "CPA", value: 65.43, suffix: "% ↓", isDecrease: true, decimals: 2 },
    ],
    strategy:
      "I directed the account toward a new growth path by introducing a bundle page to increase order value and restructuring campaigns to focus on whitelisted content. This combination created a smoother path to purchase while amplifying trust and engagement.\n\nBecause of these strategic shifts, purchases surged and cold traffic engagement hit new highs. CTR climbed to record levels, with multiple ads consistently driving **4%+ daily CTR** and **record low CPAs**.",
    creatives: ["/july1-aug26th-caliray-shopify.png", "/july1-aug26th-trend-line-CRB.png", "/CPA-CTR-purchases.png"],
    details: [
      "Implemented systematic creative testing framework with 15+ ad variations weekly",
      "Developed LTV-based audience segmentation increasing customer lifetime value",
      "Optimized funnel conversion rates through landing page A/B testing",
    ],
    creativeImage: "/july1-aug26th-caliray-shopify.png",
  },
  {
    client: "Ecommerce Company",
    headline: "BFCM Strategy That 8x'd Daily Revenue",
    summary: "Pre-tested creatives + tailored offers = 8x daily revenue",
    kpis: [
      { label: "CTR", value: 22, suffix: "% ↑", decimals: 0 },
      { label: "MER", value: 2.8, suffix: "", decimals: 1 },
      { label: "CAC Target", value: 100, suffix: "% Hit", decimals: 0 },
    ],
    strategy:
      "To maximize BFCM performance, I developed a three-part strategy built around preparation, testing, and execution. First, I ran creative tests ahead of time to identify the top performers so we could enter BFCM with proven winners. Next, I paired those creatives with a tailored BFCM offer designed to drive urgency and conversion. Finally, I scaled spend strategically to push volume without sacrificing efficiency.\n\nThe result: daily revenue skyrocketed from $25K to $201K, delivering more than 8x growth over the course of the campaign.",
    creatives: ["/july1-aug26th-caliray-shopify.png", "/july1-aug26th-trend-line-CRB.png", "/CPA-CTR-purchases.png"],
    details: [
      "Restructured campaign architecture for better attribution and scaling",
      "Implemented seasonal budget pacing strategy for peak performance periods",
      "Launched UGC content program increasing engagement and conversion rates",
    ],
    creativeImage: "/july1-aug26th-caliray-shopify.png",
  },
  {
    client: "Beauty + Makeup Brand",
    headline: "How One Creative Became the Blueprint for All Future Ads",
    summary: "The single creative that reshaped a company's growth",
    kpis: [
      { label: "CTR", value: 4.97, suffix: "%", decimals: 2 },
      { label: "ROAS", value: 3, suffix: "+", decimals: 0 },
    ],
    strategy:
      "Our integrated approach synchronized email lifecycle campaigns with paid advertising for cohesive customer messaging. We optimized product catalog feeds for dynamic advertising while testing subscription versus one-time purchase offers to maximize customer lifetime value and reduce churn rates.\n\nA single creative direction became the turning point for this company's growth. After identifying and testing a new format, I made the call to reallocate a significant portion of budget behind it. The results were almost immediate—within two days, performance metrics began to climb dramatically.\n\nThis ad quickly became the company's top-performing creative and set the blueprint for all future content. On cold traffic, it has maintained a 4.97% CTR (vs. the account average of ~1%) and consistently scaled at 3+ ROAS in a market where cold traffic averages just above 1 ROAS.\n\nBecause of this breakthrough, the company redirected its marketing strategy around this single creative, and it continues to scale from the impact of that decision today.\n\nDue to NDA, the creative cannot be shared.",
    creatives: ["/july1-aug26th-caliray-shopify.png", "/july1-aug26th-trend-line-CRB.png", "/CPA-CTR-purchases.png"],
    details: [
      "Synchronized email lifecycle campaigns with paid advertising for cohesive messaging",
      "Optimized product catalog feeds for dynamic advertising across platforms",
      "Tested subscription vs. one-time purchase offers to maximize customer value",
    ],
    creativeImage: "/july1-aug26th-caliray-shopify.png",
  },
]

function AnimatedCounter({
  value,
  suffix = "",
  isDecrease = false,
  decimals = 1,
}: { value: number; suffix?: string; isDecrease?: boolean; decimals?: number }) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    const duration = 800 // Reduced duration for better performance
    const startTime = performance.now()
    startTimeRef.current = startTime

    const animate = (currentTime: number) => {
      if (!startTimeRef.current) return
      
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      
      // Simplified easing function for better performance
      const easeOutQuad = 1 - (1 - progress) * (1 - progress)
      const currentValue = value * easeOutQuad
      
      setCount(currentValue)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setCount(value) // Ensure final value is exact
      }
    }

    // Delay animation start to prevent initial conflicts
    const timer = setTimeout(() => {
      rafRef.current = requestAnimationFrame(animate)
    }, 100)

    return () => {
      clearTimeout(timer)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [value])

  return (
    <motion.span 
      className={`text-3xl font-bold ${isDecrease ? "text-green-600" : "text-[#2563EB]"}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {count.toFixed(decimals)}
      {suffix}
    </motion.span>
  )
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1
  },
}

const modalVariants = {
  hidden: { 
    opacity: 0,
    scale: 0.9,
    y: 20
  },
  visible: { 
    opacity: 1,
    scale: 1,
    y: 0
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20
  }
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.3
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2
    }
  }
}

export default function SuccessStories() {
  const [selectedStory, setSelectedStory] = useState<(typeof successStories)[0] | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!api) return

    api.on("select", () => {
      setCurrentImageIndex(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold text-center mb-16 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Success Stories
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        >
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                y: -5,
                transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
              }}
              whileTap={{ scale: 0.98 }}
              className="h-80"
            >
              <GlowCard
                glowColor="blue"
                customSize={true}
                className="cursor-pointer w-full h-full flex flex-col"
                onClick={() => {
                  setSelectedStory(story)
                  setCurrentImageIndex(0)
                }}
              >
                <div className="text-sm font-medium text-primary mb-2">{story.client}</div>
                <h3 className="font-display text-2xl font-bold mb-4 text-foreground">{story.headline}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed flex-1">{story.summary}</p>
                {story.client !== "Ecommerce Company" && (
                  <div className="flex justify-between items-center mt-auto">
                    {story.kpis.map((kpi, kpiIndex) => (
                      <motion.span
                        key={kpiIndex}
                        className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs font-medium"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {kpi.label}: {kpi.value}
                        {kpi.suffix}
                      </motion.span>
                    ))}
                  </div>
                )}
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedStory && (
          <motion.div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
            onClick={() => setSelectedStory(null)}
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="bg-card border border-border rounded-lg p-0 max-w-7xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`${selectedStory.client === "Beauty + Makeup Brand" ? "flex flex-col" : "flex flex-col lg:flex-row"} h-full`}>
                <div className={`${selectedStory.client === "Beauty + Makeup Brand" ? "w-full" : "lg:w-1/2"} p-8 overflow-y-auto`}>
                  <motion.div 
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    <div>
                      <div className="text-sm font-medium text-primary mb-2">{selectedStory.client}</div>
                      <h3 className="font-display text-3xl font-bold mb-4 text-foreground">{selectedStory.headline}</h3>
                    </div>
                  </motion.div>

                  {selectedStory.client !== "Ecommerce Company" && (
                    <motion.div 
                      className={`grid gap-6 mb-8 ${
                        selectedStory.client === "Beauty + Makeup Brand" 
                          ? "grid-cols-1 sm:grid-cols-2 max-w-md mx-auto" 
                          : "grid-cols-1 sm:grid-cols-3"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      {selectedStory.kpis.map((kpi, index) => (
                        <motion.div 
                          key={index} 
                          className="text-center p-4 bg-secondary rounded-md border border-border"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-sm font-medium text-muted-foreground mb-2">{kpi.label}</div>
                          <AnimatedCounter 
                            value={kpi.value} 
                            suffix={kpi.suffix} 
                            isDecrease={kpi.isDecrease} 
                            decimals={kpi.decimals ?? 1}
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  <motion.div 
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    <h4 className="font-display text-xl font-bold text-foreground mb-4">Strategy</h4>
                    <div 
                      className="text-muted-foreground leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: selectedStory.strategy
                          .replace(/\*\*(.*?)\*\*/g, '<strong><u>$1</u></strong>')
                          .replace(/\n\n/g, '<br><br>')
                      }}
                    />
                  </motion.div>
                </div>

                {selectedStory.client !== "Beauty + Makeup Brand" && (
                  <motion.div 
                    className="lg:w-1/2 bg-secondary/50 p-8 flex flex-col border-l border-border"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    <div className="mb-6">
                    </div>

                    <div className="flex-1 overflow-y-auto">
                      <div className="h-full flex flex-col">
                        {selectedStory.client === "Ecommerce Company" ? (
                          <motion.div 
                            className="flex items-center justify-center h-full p-4"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6, duration: 0.4 }}
                          >
                            <div className="relative w-full h-full bg-card border border-border rounded-md shadow-sm overflow-hidden flex items-center justify-center">
                              <Image
                                src="/bfcm-success.png"
                                alt="BFCM Success"
                                fill
                                className="object-contain"
                                onLoad={() => console.log("Successfully loaded BFCM success image")}
                                onError={() => {
                                  console.error("Failed to load BFCM success image");
                                }}
                              />
                            </div>
                          </motion.div>
                        ) : (
                          <>
                            <Carousel className="flex-1" setApi={setApi}>
                              <CarouselContent className="h-full">
                                {selectedStory.creatives.map((creative, index) => (
                                  <CarouselItem key={index} className="h-full">
                                    <motion.div 
                                      className="flex items-center justify-center h-full p-4"
                                      initial={{ opacity: 0, scale: 0.9 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                                    >
                                      <div className="relative w-full h-full bg-card border border-border rounded-md shadow-sm overflow-hidden flex items-center justify-center">
                                        <img
                                          src={creative}
                                          alt={`Creative ${index + 1}`}
                                          className="max-w-full max-h-full object-contain"
                                          loading="lazy"
                                          onLoad={() => console.log(`Successfully loaded image: ${creative}`)}
                                          onError={(e) => {
                                            console.error(`Failed to load image: ${creative}`);
                                            e.currentTarget.src = "/placeholder.svg";
                                          }}
                                        />
                                      </div>
                                    </motion.div>
                                  </CarouselItem>
                                ))}
                              </CarouselContent>
                              <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                              <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                            </Carousel>
                            
                            {/* Dots indicator */}
                            <motion.div 
                              className="flex justify-center mt-4 space-x-2"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.8, duration: 0.3 }}
                            >
                              {selectedStory.creatives.map((_, index) => (
                                <motion.button
                                  key={index}
                                  onClick={() => api?.scrollTo(index)}
                                  className={`w-2 h-2 rounded-full transition-colors ${
                                    index === currentImageIndex
                                      ? "bg-primary"
                                      : "bg-muted-foreground/30"
                                  }`}
                                  aria-label={`Go to slide ${index + 1}`}
                                  whileHover={{ scale: 1.2 }}
                                  whileTap={{ scale: 0.9 }}
                                  transition={{ duration: 0.2 }}
                                />
                              ))}
                            </motion.div>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
