"use client";

import { motion } from "framer-motion";
import { Check, MapPin } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  "Licensed Texas Real Estate Agent",
  "Expert in Greater Houston Metro",
  "First-Time Buyer Specialist",
  "Military Relocation Professional",
  "Investor-Friendly Agent",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="section-padding">
        <div className="container-wide">
          <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#1e3a5f] to-[#2d5a87]">
                {/* Professional placeholder for agent photo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/40 px-8">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-white/60">Agent Photo</p>
                    <p className="text-xs sm:text-sm text-white/40 mt-2">Replace with professional headshot</p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-6 left-6 w-20 h-20 sm:w-24 sm:h-24 border border-white/20 rounded-full" />
                <div className="absolute bottom-6 right-6 w-24 h-24 sm:w-32 sm:h-32 border border-[#c9a96e]/30 rounded-full" />
              </div>

              {/* Floating badge — Houston focused */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-5 -right-2 sm:-right-6 lg:-right-12 bg-white shadow-2xl shadow-black/10 rounded-2xl p-4 sm:p-6 flex items-center gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-[#c9a96e]/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 sm:w-7 sm:h-7 text-[#c9a96e]" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-serif font-bold text-[#1e3a5f]">Houston</div>
                  <div className="text-xs sm:text-sm text-slate-500">Local Expert</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Content side */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest">About Me</span>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-4 sm:mb-6">
                Your Trusted Houston Real Estate Partner
              </h2>

              <div className="space-y-3 sm:space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                <p>
                  I’m a full-time, licensed Texas real estate agent specializing in residential properties
                  across Greater Houston. With over a decade of experience, I’ve helped hundreds of
                  families buy their first home, sell for top dollar, and build real estate investment portfolios.
                </p>

                <p>
                  I know the Houston market inside and out — from The Woodlands master-planned communities
                  to Sugar Land’s vibrant neighborhoods, Katy’s booming subdivisions to Pearland’s family-friendly streets.
                  Whether you’re a first-time buyer, relocating, selling, or investing, I provide the local expertise
                  and negotiation skills to get you the best outcome.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 space-y-2 sm:space-y-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                    </div>
                    <span className="text-slate-700 text-sm sm:text-base">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
