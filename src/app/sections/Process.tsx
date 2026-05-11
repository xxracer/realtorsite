"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Search, FileCheck, PartyPopper } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Free Consultation",
    description:
      "We discuss your goals, budget, timeline, and what you're looking for in a Houston home or sale. No pressure, no obligation.",
  },
  {
    number: "02",
    icon: Search,
    title: "Search & Strategize",
    description:
      "I set up custom property alerts, schedule showings, and analyze comparable sales to price right. You get insider access to new listings.",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Negotiate & Contract",
    description:
      "I handle all negotiations, inspections, repairs, and contingencies to protect your interests. You get the best deal possible.",
  },
  {
    number: "04",
    icon: PartyPopper,
    title: "Close & Celebrate",
    description:
      "From contract to closing in 30-45 days. I coordinate lenders, title companies, and final walkthroughs. Then we celebrate your new home!",
  },
];

export default function Process() {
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
              Process
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-3 sm:mb-4"
            >
              Simple 4-Step Process
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg px-4"
            >
              Straightforward guidance from your first call to closing day.
            </motion.p>
          </div>

          <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className="relative group"
              >
                <div className="bg-[#f8f7f4] rounded-2xl p-6 sm:p-8 text-center transition-all duration-500 hover:bg-[#1e3a5f] hover:shadow-xl hover:shadow-[#1e3a5f]/20 group-hover:text-white h-full">
                  <div className="font-serif text-4xl sm:text-5xl font-bold text-[#c9a96e]/30 mb-3 sm:mb-4 group-hover:text-[#c9a96e]/50 transition-colors">
                    {step.number}
                  </div>

                  <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto bg-white rounded-2xl flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-white/10 transition-colors">
                    <step.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#1e3a5f] group-hover:text-[#c9a96e] transition-colors" />
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e3a5f] mb-2 sm:mb-3 group-hover:text-white transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 sm:-right-4 w-6 sm:w-8 h-[2px] bg-[#c9a96e]/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
