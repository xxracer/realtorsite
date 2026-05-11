"use client";

import { motion } from "framer-motion";
import { Key, Home, TrendingUp, ArrowRight } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: Key,
    title: "Buying a Home",
    description:
      "First-time buyer? Relocating to Houston? I help you find the right neighborhood, negotiate the best price, and navigate the entire purchase process from search to closing.",
    cta: "Start House Hunting",
    featured: false,
  },
  {
    icon: Home,
    title: "Selling Your Home",
    description:
      "Get top dollar for your Houston property. Professional staging advice, photography, strategic pricing, and marketing to qualified buyers across the metro area.",
    cta: "Get Free Home Valuation",
    featured: true,
  },
  {
    icon: TrendingUp,
    title: "Investment Properties",
    description:
      "Looking for rental income or fix-and-flip opportunities? I analyze Houston markets to find cash-flow positive properties in high-growth areas.",
    cta: "Explore Investments",
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
} as const;

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#f8f7f4]">
      <div className="section-padding">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest"
            >
              Services
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-3 sm:mb-4"
            >
              How I Help You
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg px-4"
            >
              Full-service Houston real estate representation for every stage of your property journey.
            </motion.p>
          </div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className={`relative group rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-500 ${
                  service.featured
                    ? "bg-[#1e3a5f] text-white shadow-2xl shadow-[#1e3a5f]/30"
                    : "bg-white hover:shadow-xl hover:shadow-black/5"
                }`}
              >
                {service.featured && (
                  <div className="absolute -top-3 right-4 sm:right-6 bg-[#c9a96e] text-white text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 ${
                    service.featured ? "bg-white/10" : "bg-[#c9a96e]/10"
                  }`}
                >
                  <service.icon className={`w-6 h-6 sm:w-7 sm:h-7 text-[#c9a96e]`} />
                </div>

                <h3
                  className={`font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${
                    service.featured ? "text-white" : "text-[#1e3a5f]"
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`leading-relaxed mb-5 sm:mb-6 text-sm sm:text-base ${
                    service.featured ? "text-white/70" : "text-slate-600"
                  }`}
                >
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 font-semibold text-sm transition-colors ${
                    service.featured
                      ? "text-[#c9a96e] hover:text-white"
                      : "text-[#1e3a5f] hover:text-[#c9a96e]"
                  }`}
                >
                  {service.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
