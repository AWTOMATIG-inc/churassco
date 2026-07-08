"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import gauchoGrill from "@/assets/about/gaucho-grill.png";
import churasscoHeritage from "@/assets/chefs-special/churassco-heritage.webp";

export default function SpecialsPhilosophy() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="philosophy" className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-orange/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] bg-golden/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Narrative Content Column */}
          <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
            <motion.div variants={itemVariants} className="space-y-4">
              <span className="text-golden text-xs uppercase tracking-[0.35em] font-semibold block">
                The Core Philosophy
              </span>
              <h2 className="text-4xl lg:text-6xl font-monthoers text-orange tracking-wider uppercase leading-tight">
                Honoring the Flame, <br />
                <span className="text-white">Elevating the Craft</span>
              </h2>
              <div className="w-16 h-[2px] bg-golden/40 my-6" />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-6 text-gray-300 font-light leading-relaxed text-base font-helvetica"
            >
              <p className="first-letter:text-5xl first-letter:font-monthoers first-letter:text-orange first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                To cook with open flames is to engage with nature in its rawest, most volatile form. Our philosophy at Churrasco is built around this dynamic interaction. We do not shield our meats from the smoke; we invite the charcoal and hardwoods to impart their unique, smoky signatures.
              </p>
              <p>
                Each cut is chosen with meticulous attention to marbling and texture, then aged to peak tenderness. Using nothing but coarse sea salt and carefully measured heat, we draw out the natural juices and depth of flavor, ensuring each bite feels like a celebratory ritual.
              </p>
              <p>
                Seasonality governs our kitchen. Our signature side dishes and tableside carvings shift with the harvest, celebrating fresh, locally-sourced produce combined with authentic South American spices. It is our promise of pure craftsmanship.
              </p>
            </motion.div>

            {/* Quote block */}
            <motion.div
              variants={itemVariants}
              className="border-l-2 border-golden/40 pl-6 italic text-golden/90 font-light text-lg font-helvetica"
            >
              "The fire is our guide. It teaches us patience, demands our respect, and rewards us with flavors that cannot be replicated in any modern oven."
            </motion.div>
          </div>

          {/* Immersive Image Grid Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[450px] sm:min-h-[600px] w-full order-1 lg:order-2">
            {/* Main Picture */}
            <motion.div
              variants={itemVariants}
              className="relative w-[72%] aspect-[3/4] rounded-3xl overflow-hidden border border-golden/20 shadow-luxury self-start z-10 mr-auto"
            >
              <Image
                src={gauchoGrill}
                alt="Chef preparing meat over gaucho fire grill pit"
                fill
                sizes="(max-w-768px) 70vw, 35vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            {/* Overlapping Image */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9, x: 25 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  transition: { duration: 1.0, delay: 0.4 },
                },
              }}
              className="absolute right-0 bottom-4 w-[48%] aspect-[3/4] rounded-3xl overflow-hidden border border-golden/30 bg-[#1a0505] p-2 shadow-luxury z-20"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={churasscoHeritage}
                  alt="Skewered meats grilled over fire"
                  fill
                  sizes="(max-w-768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Subtle branding tag */}
            <div className="absolute left-[35%] -bottom-6 bg-golden/10 border border-golden/25 backdrop-blur-md px-6 py-3 rounded-xl z-30 hidden sm:block">
              <span className="font-monthoers text-orange tracking-widest text-sm block">100% WOOD-FIRED</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
