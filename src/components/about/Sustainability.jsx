"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    title: "PASTURE-RAISED ETHICS",
    desc: "We import our beef exclusively from verified sustainable ranches in South America and Australia, where cattle roam freely on natural grass pastures without hormones.",
  },
  {
    title: "ZERO KILOMETER GREENS",
    desc: "Our gourmet salad bar is supplied daily by independent local growers in Dhaka's agricultural belts, ensuring fresh produce that supports local family farming.",
  },
  {
    title: "CONSCIOUS GRILLED COALS",
    desc: "We cook using strictly certified, managed forestry fruitwood and high-density natural lump charcoal, ensuring smoke levels are safe and carbon impacts are mitigated.",
  },
];

export default function Sustainability() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 border-t border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block">
              Sourcing & Quality
            </span>
            <h2 className="text-4xl lg:text-5xl font-monthoers text-orange tracking-wider uppercase leading-tight">
              Honoring The <br />
              <span className="text-white">Earth & Hearth</span>
            </h2>
            <div className="w-16 h-[2px] bg-golden/40 my-4" />
            <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed font-helvetica">
              True luxury does not take shortcuts. We believe that the quality of our dining experience is directly connected to how we treat our soils, our livestock, and our local community. 
            </p>
            <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed font-helvetica">
              By enforcing rigorous kitchen sanitation, working with pasture-raised beef suppliers, and practicing ethical wood sourcing, we protect both culinary heritage and environmental futures.
            </p>
          </div>

          {/* Right Column: Sustainable Pillars List */}
          <div className="lg:col-span-7 space-y-6">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-[#100303]/60 border border-golden/15 hover:border-golden/35 rounded-2xl p-6 sm:p-8 flex items-start gap-5 transition-colors duration-300"
              >
                {/* Checkmark icon */}
                <div className="w-8 h-8 rounded-full bg-golden/10 border border-golden/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="w-4 h-4 text-golden"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-monthoers text-white uppercase text-base tracking-widest">
                    {pillar.title}
                  </h4>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed font-helvetica">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
