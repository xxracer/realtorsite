"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background — deep, premium dark tones */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#132238] to-[#1a2d4d]" />

      {/* Subtle texture overlay for depth */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm accent glow — subtle gold */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[#c9a96e]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-[#c9a96e]/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 section-padding w-full pt-28 pb-20 sm:pt-32 lg:pt-0 lg:pb-0">
        <div className="container-wide">
          <div className="max-w-3xl">
            {/* Subtle tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 text-[#c9a96e] text-xs sm:text-sm font-semibold mb-6 sm:mb-8 tracking-wide"
            >
              Greater Houston Real Estate
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif text-[2.25rem] leading-[1.1] sm:text-5xl md:text-[3.25rem] lg:text-6xl font-bold text-white mb-5 sm:mb-6"
            >
              Find Your Perfect{" "}
              <span className="text-[#c9a96e]">Houston Home</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-lg md:text-xl text-white/60 leading-relaxed mb-8 sm:mb-10 max-w-xl"
            >
              Helping families buy, sell, and invest in real estate across{" "}
              <strong className="text-white/90">The Woodlands, Sugar Land, Katy & Pearland</strong>.
              Personalized service for every client.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <a href="#contact" className="btn-accent group w-full sm:w-auto justify-center">
                Get Free Consultation
                <ArrowRight className="inline-block w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#listings" className="px-6 sm:px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 hover:border-white/40 transition-all w-full sm:w-auto text-center">
                View Hot Listings
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
