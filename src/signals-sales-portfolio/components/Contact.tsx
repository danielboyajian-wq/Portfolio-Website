"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@signalstosales.com")
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (err) {
      console.error("Failed to copy email:", err)
    }
  }

  return (
    <>
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative">
          <motion.button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#2563EB] text-white px-16 py-6 rounded-2xl font-display text-3xl font-bold hover:bg-[#2563EB]/90 transition-colors duration-200 relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 25px 50px rgba(37, 99, 235, 0.4)",
              y: -5,
            }}
            whileTap={{
              scale: 0.95,
              boxShadow: "0 15px 30px rgba(37, 99, 235, 0.3)",
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-100%" }}
              whileTap={{ x: "100%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            <span className="relative z-10">Hire Me</span>

            {/* Impact rings */}
            <motion.div
              className="absolute inset-0 border-4 border-white/20 rounded-2xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </motion.button>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl font-bold mb-6 text-center">Let's Connect</h3>

              <div className="space-y-4">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-[#0077B5] text-white py-3 rounded-lg font-medium hover:bg-[#0077B5]/90 transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  Connect on LinkedIn
                </a>

                {/* Email */}
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-3 w-full bg-gray-100 text-[#0A0A0A] py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {copySuccess ? "Email Copied!" : "Copy Email"}
                </button>

                {/* Close button */}
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full py-3 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
