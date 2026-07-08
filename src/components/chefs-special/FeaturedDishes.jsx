"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import churasscoHeritage from "@/assets/chefs-special/churassco-heritage.webp";
import specialPlates from "@/assets/chefs-special/special-plates.webp";
import ButtonWithBorder from "../ButtonWithBorder";

export default function FeaturedDishes() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 relative overflow-hidden z-[2] border-t border-white/5">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Signature Presentation
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Signature Platter Experiences
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-24 lg:space-y-40"
        >
          {/* Dish 1: Chef's Special Platter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image Column */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-6 relative group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-golden/20 shadow-luxury">
                <Image
                  src={churasscoHeritage}
                  alt="Churrasco - Brazilian Flame-Grilled Perfection platter"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-300" />
              </div>
              {/* Corner accent */}
              <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-orange/60 rounded-tl-xl pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-orange/60 rounded-br-xl pointer-events-none" />
            </motion.div>

            {/* Narrative Column */}
            <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-orange/10 border border-orange/30 text-orange text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                  Brazilian Barbecue Classic
                </span>
                <span className="bg-golden/10 border border-golden/30 text-golden text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                  Carved Tableside
                </span>
              </div>

              <h4 className="font-monthoers text-3xl md:text-4xl text-white uppercase tracking-wide">
                Chef's Special Platter
              </h4>

              <p className="text-gray-300 font-light leading-relaxed text-base">
                Tender cuts of premium meat, marinated with a touch of coarse salt and grilled over an open flame for that smoky, charred flavor. Served fresh off the skewer and sliced at your table, this Brazilian barbecue classic delivers juicy bites bursting with authentic South American taste. Best enjoyed with our signature sides and house-made sauces.
              </p>

              {/* Dish Metadata */}
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
                <div>
                  <span className="text-golden text-[11px] uppercase tracking-wider block font-semibold">
                    Preparation Style
                  </span>
                  <span className="text-gray-400 text-sm font-light mt-1 block">
                    Flame-grilled over open wood fire, served hot off the skewer
                  </span>
                </div>
                <div>
                  <span className="text-golden text-[11px] uppercase tracking-wider block font-semibold">
                    Signature Pairing
                  </span>
                  <span className="text-gray-400 text-sm font-light mt-1 block">
                    House-made chimichurri & special side options
                  </span>
                </div>
              </div>

              <div className="pt-6">
                <ButtonWithBorder
                  name="Book Table Experience"
                  link={true}
                  href="/book-table"
                  className="px-8 py-2.5 text-xs"
                />
              </div>
            </motion.div>
          </div>

          {/* Dish 2: Experience Churrasco at Home */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Narrative Column */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-6 order-2 lg:order-1 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-orange/10 border border-orange/30 text-orange text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                  Flame-Grilled Catering
                </span>
                <span className="bg-golden/10 border border-golden/30 text-golden text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                  Delivered Hot
                </span>
              </div>

              <h4 className="font-monthoers text-3xl md:text-4xl text-white uppercase tracking-wide">
                Experience Churrasco at Home
              </h4>

              <p className="text-gray-300 font-light leading-relaxed text-base">
                Experience the rich flavors of Brazilian barbecue in Khilgaon. Get flame-grilled, perfectly seasoned, and delivered fresh to your home. Enjoy our signature selection formatted elegantly for family meals and gatherings.
              </p>

              {/* Core Features list */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-300 font-light">
                <li className="flex items-center gap-3">
                  <span className="size-2 bg-orange rounded-full flex-shrink-0" />
                  Authentic Brazilian-style barbecue
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-2 bg-orange rounded-full flex-shrink-0" />
                  Grilled fresh over open flames
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-2 bg-orange rounded-full flex-shrink-0" />
                  Seasoned with coarse salt for pure flavor
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-2 bg-orange rounded-full flex-shrink-0" />
                  Delivered hot and ready to enjoy
                </li>
                <li className="flex items-center gap-3 sm:col-span-2">
                  <span className="size-2 bg-orange rounded-full flex-shrink-0" />
                  Perfect for family meals or gatherings
                </li>
              </ul>

              <div className="pt-6">
                <ButtonWithBorder
                  name="Order Catering"
                  link={true}
                  href="/book-table"
                  className="px-8 py-2.5 text-xs"
                />
              </div>
            </motion.div>

            {/* Image Column */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-6 order-1 lg:order-2 relative group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-golden/20 shadow-luxury">
                <Image
                  src={specialPlates}
                  alt="Experience Churrasco at Home platter box"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-300" />
              </div>
              {/* Corner accent */}
              <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-orange/60 rounded-tr-xl pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-orange/60 rounded-bl-xl pointer-events-none" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
