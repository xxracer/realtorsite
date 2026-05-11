"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight, Send } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", interest: "", message: "" });
    }, 3000);
  };

  return (
    <footer id="contact" className="bg-[#0f172a] text-white">
      {/* Lead Capture Form Section */}
      <div className="section-padding py-16 sm:py-20 border-b border-white/10">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Headline & Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs sm:text-sm font-semibold text-[#c9a96e] uppercase tracking-widest">
                Ready to Move?
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-4 sm:mb-6">
                Let's Find Your
                <br className="hidden sm:block" />{" "}
                <span className="text-[#c9a96e]">Dream Home</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10 max-w-md">
                Whether buying or selling, every great deal starts with a conversation.
                No pressure, no obligation — just honest advice from a Houston local.
              </p>

              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-slate-500">Serving</p>
                    <p className="text-sm sm:text-base font-semibold">Greater Houston, TX</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-slate-500">Availability</p>
                    <p className="text-sm sm:text-base font-semibold">Mon – Sat: 9AM – 7PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10"
            >
              <h3 className="font-serif text-xl sm:text-2xl font-bold mb-1">Get In Touch</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-5 sm:mb-6">
                Fill out the form and I will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-emerald-400 mb-2">Message Sent!</h4>
                  <p className="text-slate-400 text-sm">I will reach out to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                    <select
                      value={formData.interest || "placeholder"}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value === "placeholder" ? "" : e.target.value })}
                      className="form-select"
                    >
                      <option value="placeholder" disabled>I'm interested in...</option>
                      <option value="buy">Buying a Home</option>
                      <option value="sell">Selling My Home</option>
                      <option value="invest">Investment Property</option>
                      <option value="valuation">Free Home Valuation</option>
                      <option value="other">Something Else</option>
                    </select>
                  </div>
                  <textarea
                    placeholder="Tell me about your goals..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-input resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full btn-accent justify-center text-sm sm:text-base"
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    Send Message
                  </button>
                  <p className="text-[10px] sm:text-xs text-slate-500 text-center">
                    Your information is never shared. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="section-padding py-12 sm:py-16">
        <div className="container-wide grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#c9a96e] flex items-center justify-center mb-4 sm:mb-5">
              <span className="text-[#0f172a] font-serif font-bold text-lg sm:text-xl">H</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Houston Homes Realty</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
              Trusted Houston realtor helping families find their perfect home across The Woodlands,
              Sugar Land, Katy, Pearland & Inner Loop.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {["x", "fb", "ig", "li"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#c9a96e] hover:text-[#0f172a] transition-all text-[10px] sm:text-xs font-bold uppercase"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-4 sm:mb-5">Quick Links</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-slate-400 text-xs sm:text-sm">
              {[
                { label: "Buy a Home", href: "#services" },
                { label: "Sell My Home", href: "#services" },
                { label: "Home Valuation", href: "#services" },
                { label: "Investment Properties", href: "#services" },
                { label: "First-Time Buyer Guide", href: "#faq" },
                { label: "Mortgage Calculator", href: "#faq" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#c9a96e] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-4 sm:mb-5">Service Areas</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-slate-400 text-xs sm:text-sm">
              {[
                "Houston Inner Loop",
                "The Woodlands",
                "Sugar Land",
                "Katy",
                "Pearland",
                "Cypress",
                "Spring",
                "Richmond / Rosenberg",
              ].map((area) => (
                <li key={area} className="hover:text-[#c9a96e] transition-colors">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info — solo info general, sin placeholders fake */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-4 sm:mb-5">Contact</h4>
            <ul className="space-y-3 sm:space-y-4 text-slate-400 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a96e] flex-shrink-0 mt-0.5" />
                <span>Greater Houston, TX</span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a96e]" />
                <span>Mon – Sat: 9AM – 7PM</span>
              </li>
              <li className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#c9a96e] hover:text-white transition-colors font-semibold text-sm"
                >
                  Use the form above
                  <ArrowRight className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 section-padding py-5 sm:py-6">
        <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-slate-500 text-xs sm:text-sm text-center sm:text-left">
            © {year} Houston Homes Realty. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 text-slate-500 text-xs sm:text-sm">
            <a href="#" className="hover:text-[#c9a96e] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#c9a96e] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#c9a96e] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
