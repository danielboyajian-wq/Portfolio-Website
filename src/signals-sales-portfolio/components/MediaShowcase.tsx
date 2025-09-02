"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { XMarkIcon } from "@heroicons/react/24/outline"
import { AnimatedCard, CardBody, CardTitle, CardVisual, Visual1 } from "@/components/ui/animated-card"
import {
  AnimatedCard as AnimatedCardChart,
  CardBody as CardBodyChart,
  CardTitle as CardTitleChart,
  CardVisual as CardVisualChart,
  Visual3,
} from "@/components/ui/animated-card-chart"

const transformations = [
  {
    title: "AOV after Offer Optimization",
    chartColors: { main: "#2563EB", secondary: "#60A5FA" },
    useVisual3: true,
    details: {
      description:
        "Transformed underperforming offer campaigns through strategic optimization of messaging, targeting, and creative assets.",
      metrics: [
        { label: "Revenue Increase", value: "+89%" },
        { label: "Cost Per Acquisition", value: "-36%" },
        { label: "Conversion Rate", value: "+18%" },
        { label: "Average Order Value", value: "+22%" },
      ],
    },
  },
  {
    title: "Black Friday",
    chartColors: { main: "#ff6900", secondary: "#f54900" },
    useVisual3: false,
    details: {
      description:
        "Executed high-impact Black Friday campaign strategy that maximized seasonal traffic and conversions through precise timing and targeting.",
      metrics: [
        { label: "Lead Volume", value: "+140%" },
        { label: "Cost Per Lead", value: "-60%" },
        { label: "Click-Through Rate", value: "+28%" },
        { label: "Quality Score", value: "+15%" },
      ],
    },
  },
]

export default function MediaShowcase() {
  const [expandedCard, setExpandedCard] = useState<any>(null)

  return (
    <section className="py-4 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className="font-display text-2xl font-bold mb-8 text-center">Account Transformations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
            {transformations.map((transformation, index) =>
              transformation.useVisual3 ? (
                <AnimatedCardChart key={index} onClick={() => setExpandedCard(transformation)} className="h-80 w-80">
                  <CardVisualChart>
                    <Visual3
                      mainColor={transformation.chartColors.main}
                      secondaryColor={transformation.chartColors.secondary}
                    />
                  </CardVisualChart>
                  <CardBodyChart>
                    <CardTitleChart>{transformation.title}</CardTitleChart>
                  </CardBodyChart>
                </AnimatedCardChart>
              ) : (
                <AnimatedCard key={index} onClick={() => setExpandedCard(transformation)} className="h-80 w-80">
                  <CardVisual>
                    <Visual1
                      mainColor={transformation.chartColors.main}
                      secondaryColor={transformation.chartColors.secondary}
                    />
                  </CardVisual>
                  <CardBody>
                    <CardTitle>{transformation.title}</CardTitle>
                  </CardBody>
                </AnimatedCard>
              ),
            )}
          </div>
        </motion.div>
      </div>

      {expandedCard && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">
          <motion.div
            className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-3xl font-bold">{expandedCard.title}</h3>
              <button
                onClick={() => setExpandedCard(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">Content coming soon...</p>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  )
}
