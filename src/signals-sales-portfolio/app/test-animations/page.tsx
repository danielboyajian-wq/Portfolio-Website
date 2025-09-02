"use client"

import Services from "@/components/Services"
import { motion } from "framer-motion"
import { Target, Palette, TrendingUp, FileText } from "lucide-react"

// Simple isolated test component
function TestCard({ title, icon: Icon, index }: { title: string; icon: any; index: number }) {
  return (
    <motion.div
      className="w-full h-48"
    >
      {/* Complete hover area coverage - no gaps */}
      <motion.div
        className="group w-full h-full rounded-2xl bg-white border border-gray-200 shadow-sm cursor-pointer relative"
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.2, ease: "easeInOut" }
        }}
        style={{ 
          // Ensure the entire area is interactive
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Hover effects - positioned behind content */}
        <div className="absolute inset-0 rounded-2xl shadow-lg border-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-200 ease-in-out" />
        
        {/* Subtle glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out" />
        
        {/* Content - positioned above hover effects */}
        <div className="relative z-10 p-6 h-full flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <span className="rounded-full border px-2.5 py-1 text-xs bg-white/80 font-medium group-hover:bg-white group-hover:border-blue-300 transition-all duration-200 ease-in-out">
              Card {index + 1}
            </span>
            <Icon className="w-5 h-5 text-slate-400 opacity-70 group-hover:opacity-100 group-hover:text-blue-500 transition-all duration-200 ease-in-out" />
          </div>
          <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-all duration-200 ease-in-out">
            {title}
          </h3>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function TestAnimationsPage() {
  const testCards = [
    { title: "Test Card 1", icon: Target },
    { title: "Test Card 2", icon: Palette },
    { title: "Test Card 3", icon: TrendingUp },
    { title: "Test Card 4", icon: FileText },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold text-center mb-8">Animation Test Page</h1>
        
        <div className="mb-8 p-4 bg-blue-50 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Expected Behavior:</h2>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>All cards should scale up slightly (1.02x) on hover</li>
            <li>All cards should show a subtle shadow and blue border on hover</li>
            <li>All cards should have a subtle glow effect on hover</li>
            <li>Icons should change color on hover</li>
            <li>Titles should change color on hover</li>
            <li>All animations should be smooth and consistent (200ms, ease-in-out)</li>
            <li><strong>Hover should work across the ENTIRE card surface - no dead zones!</strong></li>
          </ul>
        </div>

        {/* Isolated test cards */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Isolated Test Cards</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testCards.map((card, index) => (
              <TestCard key={index} {...card} index={index} />
            ))}
          </div>
        </div>

        {/* Services component */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">Services Component</h2>
          <Services />
        </div>
      </div>
    </div>
  )
}
