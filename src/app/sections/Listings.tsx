"use client";

import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Maximize, ArrowRight, ExternalLink } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const listings = [
  {
    title: "Modern Family Home",
    location: "The Woodlands, TX",
    price: "$425,000",
    beds: 4,
    baths: 3,
    sqft: "2,450",
    badge: "For Sale",
    badgeColor: "bg-[#1e3a5f]",
    url: "#",
  },
  {
    title: "Downtown Houston Condo",
    location: "Houston, TX — Inner Loop",
    price: "$385,000",
    beds: 2,
    baths: 2,
    sqft: "1,100",
    badge: "Hot Deal",
    badgeColor: "bg-[#c9a96e]",
    url: "#",
  },
  {
    title: "Suburban Houston Retreat",
    location: "Sugar Land, TX",
    price: "$575,000",
    beds: 5,
    baths: 4,
    sqft: "3,200",
    badge: "New",
    badgeColor: "bg-emerald-500",
    url: "#",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
} as const;

export default function Listings() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="listings" className="py-20 sm:py-24 bg-[#f8f7f4]">
      <div className="section-padding">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest"
            >
              Hot Listings
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-2 sm:mt-3 mb-3 sm:mb-4"
            >
              Featured Houston Homes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg px-4"
            >
              Current properties available across Greater Houston. Click any listing to view full details.
            </motion.p>
          </div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
          >
            {listings.map((listing) => (
              <motion.a
                key={listing.title}
                href={listing.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 block"
              >
                <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-5xl">
                    🏡
                  </div>
                  <div className={`absolute top-3 sm:top-4 left-3 sm:left-4 ${listing.badgeColor} text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full uppercase tracking-wider`}>
                    {listing.badge}
                  </div>
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1e3a5f]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e3a5f] mb-1">{listing.title}</h3>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs sm:text-sm mb-3 sm:mb-4">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    {listing.location}
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5">
                    <div className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      {listing.beds} Beds
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      {listing.baths} Baths
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      {listing.sqft} sqft
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-slate-100">
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#1e3a5f]">{listing.price}</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#1e3a5f] flex items-center gap-1 transition-colors">
                      View Details
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className="text-center mt-10 sm:mt-12">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 text-sm sm:text-base"
            >
              View All Listings
              <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
