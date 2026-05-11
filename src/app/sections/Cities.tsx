"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, TrendingUp } from "lucide-react";

const cities = [
  {
    name: "The Woodlands",
    description: "Master-planned community with top-rated schools, golf courses, and upscale shopping.",
    median: "$520K",
    trend: "+8.2%",
  },
  {
    name: "Sugar Land",
    description: "Diverse suburb with excellent schools, parks, and a vibrant Town Square.",
    median: "$410K",
    trend: "+6.5%",
  },
  {
    name: "Katy",
    description: "Fast-growing area with affordable homes, great schools, and easy commute.",
    median: "$360K",
    trend: "+9.1%",
  },
  {
    name: "Pearland",
    description: "Family-friendly with medical center proximity, parks, and sports complexes.",
    median: "$340K",
    trend: "+7.3%",
  },
  {
    name: "Houston Inner Loop",
    description: "Urban living, walkable neighborhoods, and quick access to downtown.",
    median: "$580K",
    trend: "+5.8%",
  },
  {
    name: "Cypress",
    description: "Suburban charm with excellent schools, parks, and a close-knit feel.",
    median: "$375K",
    trend: "+8.7%",
  },
];

export default function Cities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="section-padding">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest"
            >
              Service Areas
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-3 sm:mb-4"
            >
              Houston Areas I Serve
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg px-4"
            >
              Local market expertise across Greater Houston's best neighborhoods.
            </motion.p>
          </div>

          <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {cities.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-[#f8f7f4] rounded-2xl p-5 sm:p-6 hover:bg-[#1e3a5f] transition-all duration-500 hover:shadow-xl hover:shadow-[#1e3a5f]/20"
              >
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a96e] flex-shrink-0" />
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e3a5f] group-hover:text-white transition-colors">
                      {city.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 group-hover:text-emerald-400 text-xs sm:text-sm font-medium">
                    <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    {city.trend}
                  </div>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm mb-3 sm:mb-4 group-hover:text-white/70 transition-colors">
                  {city.description}
                </p>

                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-slate-200 group-hover:border-white/10 transition-colors">
                  <span className="text-xs sm:text-sm text-slate-500 group-hover:text-white/50 transition-colors">Median Home Price</span>
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#1e3a5f] group-hover:text-[#c9a96e] transition-colors">
                    {city.median}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
