"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    num: "01",
    title: "The Fire",
    subtitle: "AUTHENTIC CRAFTSMANSHIP",
    desc: "Cooking with fire is an art of patience. We honor traditional South American techniques, slow-roasting cuts over natural wood-fired embers. We season simply with coarse sea salt, allowing the pure, smoky flavors of the meat to stand as the centerpiece.",
  },
  {
    num: "02",
    title: "The Harvest",
    subtitle: "UNCOMPROMISING PURITY",
    desc: "We believe exceptional flavor begins at the source. From carefully selected pasture-raised beef to organic vegetables handpicked from local farms, every ingredient is audited for quality, freshness, and sustainability before entering our kitchen.",
  },
  {
    num: "03",
    title: "The Table",
    subtitle: "IMMERSIVE HOSPITALITY",
    desc: "Dining is a shared celebration. Our signature tableside rodizio service brings the kitchen's energy directly to you. Our passadors carve succulent skewers onto your plate, weaving storytelling, warmth, and hospitality into every interaction.",
  },
];

export default function Philosophy() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 border-t border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Our Culinary Philosophy
          </span>
          <h2 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            The Three Pillars of Churrasco
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Our kitchen runs on three simple, non-negotiable values that define every plate we serve and every guest we welcome.
          </p>
        </div>

        {/* Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-[#100303]/70 border border-golden/20 rounded-2xl p-8 lg:p-10 relative overflow-hidden flex flex-col justify-between shadow-lg hover:border-golden/50 hover:shadow-luxury transition-all duration-300 group"
            >
              {/* Giant Background Number */}
              <div className="absolute -top-4 -right-2 text-7xl lg:text-9xl font-monthoers text-golden/5 select-none transition-colors duration-300 group-hover:text-golden/10">
                {pillar.num}
              </div>

              <div className="space-y-4 relative z-10">
                <span className="text-golden text-[10px] uppercase tracking-[0.25em] font-semibold block">
                  {pillar.subtitle}
                </span>
                <h3 className="font-monthoers text-2xl lg:text-3xl text-white tracking-wide uppercase group-hover:text-orange transition-colors duration-300">
                  {pillar.title}
                </h3>
                <div className="w-8 h-[1px] bg-golden/30 my-4 group-hover:w-16 transition-all duration-300"></div>
                <p className="text-gray-300 text-sm leading-relaxed font-light font-helvetica">
                  {pillar.desc}
                </p>
              </div>

              {/* Card Footer Detail */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-golden/40 font-semibold uppercase tracking-widest relative z-10">
                <span>Churrasco Tradition</span>
                <span className="text-orange group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
