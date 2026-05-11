"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Calendar, Award } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedCounter from "../components/AnimatedCounter";

const stats = [
  {
    icon: Users,
    value: 200,
    suffix: "+",
    label: "Families Helped",
  },
  {
    icon: TrendingUp,
    value: 50,
    prefix: "$",
    suffix: "M+",
    label: "Sales Volume",
  },
  {
    icon: Calendar,
    value: 10,
    suffix: "+",
    label: "Years Experience",
  },
  {
    icon: Award,
    value: 100,
    suffix: "%",
    label: "Client Commitment",
  },
];

export default function Trust() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-100">
      <div className="section-padding">
        <div className="container-wide">
          <div
            ref={ref}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="text-center"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 bg-[#f8f7f4] rounded-2xl flex items-center justify-center">
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#c9a96e]" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a5f] mb-1">
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix || ""}
                    suffix={stat.suffix || ""}
                  />
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
