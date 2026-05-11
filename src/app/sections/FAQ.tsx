"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How do I buy a house in Houston as a first-time buyer?",
    answer:
      "First, get pre-approved for a mortgage to know your budget. Then hire a Houston realtor who knows the local market. View homes, make an offer, get an inspection, and close. The Houston home buying process typically takes 30-45 days from contract to closing. I guide first-time buyers through every step at no cost to you.",
  },
  {
    question: "What is the average home price in Houston?",
    answer:
      "Houston home prices vary by neighborhood. The Woodlands median is around $520,000, Sugar Land around $410,000, Katy around $360,000, Pearland around $340,000, and Houston Inner Loop around $580,000. Prices fluctuate based on neighborhood, school district, and market conditions. I provide free Comparative Market Analyses (CMAs) for any area you're considering.",
  },
  {
    question: "Do I need a realtor to sell my home in Houston?",
    answer:
      "No, but a Houston realtor helps you price competitively, market to qualified buyers, negotiate offers, handle paperwork, and close faster. On average, homes sold with a realtor fetch 15-20% more than FSBO (For Sale By Owner) properties. My commission is typically paid by the seller and covers full marketing, negotiation, and transaction management.",
  },
  {
    question: "How much are closing costs in Houston?",
    answer:
      "Houston closing costs typically range from 2% to 5% of the home's purchase price. Buyers usually pay loan origination fees, appraisal, inspection, and title insurance. Sellers typically cover realtor commissions (5-6%) and may negotiate other concessions. I provide a detailed closing cost estimate before you make or accept any offer.",
  },
  {
    question: "What areas in Houston do you serve?",
    answer:
      "I serve clients across the Greater Houston metropolitan area including The Woodlands, Sugar Land, Katy, Pearland, Houston Inner Loop, Cypress, Spring, Richmond, Rosenberg, and surrounding suburbs. If you're looking in a specific area not listed, contact me — I likely know a trusted referral partner there.",
  },
  {
    question: "How do I get pre-approved for a mortgage in Houston?",
    answer:
      "Contact a mortgage lender or bank to start the pre-approval process. You'll need to provide income documentation (W-2s, tax returns), bank statements, and authorize a credit check. Pre-approval letters are typically valid for 60-90 days. I work with several trusted Houston lenders who can get you pre-approved quickly and offer competitive rates.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#f8f7f4]">
      <div className="section-padding">
        <div className="container-wide max-w-4xl">
          <div className="text-center mb-12 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest"
            >
              FAQ
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-3 sm:mb-4"
            >
              Common Houston Real Estate Questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg px-4"
            >
              Everything you need to know about buying or selling in Houston.
            </motion.p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  openIndex === i
                    ? "bg-white border-white shadow-lg shadow-black/5"
                    : "bg-white/50 border-transparent hover:bg-white hover:border-slate-200"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left gap-4"
                >
                  <span
                    className={`font-semibold pr-4 transition-colors text-sm sm:text-base ${
                      openIndex === i ? "text-[#1e3a5f]" : "text-slate-700"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all ${
                      openIndex === i
                        ? "bg-[#c9a96e] text-white"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {openIndex === i ? (
                      <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    )}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-5 sm:px-6 pb-4 sm:pb-5 text-slate-600 leading-relaxed text-sm sm:text-base">
                    {faq.answer}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
