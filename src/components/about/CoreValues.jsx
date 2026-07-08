"use client";

import { motion } from "framer-motion";

const VALUES = [
  {
    num: "01",
    title: "Uncompromising Quality",
    desc: "From the temperature-controlled aging to the custom thickness of every steak, we audit every meat cut using international steakhouse standards.",
  },
  {
    num: "02",
    title: "Honest Craftsmanship",
    desc: "We cook exclusively over select fruitwood and natural charcoal fire pits, refusing chemical shortcuts, tenderizers, or artificial enhancers.",
  },
  {
    num: "03",
    title: "Immersive Hospitality",
    desc: "We treat every table as our family hearth, creating a warm, interactive environment where servers and carvers share our culinary heritage.",
  },
  {
    num: "04",
    title: "Soulful Sourcing",
    desc: "We build relationships with local sustainable farms and premium pasture-raised beef importers who honor ethical farming traditions.",
  },
];

export default function CoreValues() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 border-t border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Our DNA
          </span>
          <h2 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Core Values
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            The foundation of everything we build, slice, and serve at Churrasco.
          </p>
        </div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {VALUES.map((val, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-[#100303]/60 border border-golden/15 rounded-2xl p-8 relative flex flex-col justify-between hover:border-golden/45 transition-all duration-300 group"
            >
              <div>
                {/* Outlined Stylized Number */}
                <div 
                  className="text-5xl lg:text-6xl font-monthoers text-transparent select-none mb-6 group-hover:text-golden/10 transition-colors duration-300"
                  style={{ WebkitTextStroke: "1px rgba(185, 161, 85, 0.35)" }}
                >
                  {val.num}
                </div>
                <h4 className="font-monthoers text-white uppercase text-lg tracking-wider mb-4 group-hover:text-orange transition-colors duration-300">
                  {val.title}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed font-helvetica">
                  {val.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
