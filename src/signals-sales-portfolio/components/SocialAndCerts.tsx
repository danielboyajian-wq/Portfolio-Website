"use client"

import { motion } from "framer-motion"

const socialLinks = [
  { name: "LinkedIn", href: "#", icon: "LI" },
  { name: "X/Twitter", href: "#", icon: "X" },
  { name: "Instagram", href: "#", icon: "IG" },
]

const certifications = [
  "Meta Blueprint",
  "Google Ads",
  "Google Analytics",
  "TikTok Marketing",
  "Shopify Partner",
  "Klaviyo Expert",
]

export default function SocialAndCerts() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h3 className="font-display text-2xl font-bold mb-8">Connect with me</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#2563EB] text-white rounded-lg flex items-center justify-center font-bold hover:bg-[#2563EB]/90 transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <h3 className="font-display text-2xl font-bold mb-8">Certifications</h3>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="bg-white px-4 py-2 rounded-full text-sm font-medium border border-gray-200 hover:border-[#2563EB] transition-colors duration-200"
                >
                  {cert}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
