"use client";

import specialPlates from "@/assets/chefs-special/special-plates.webp";
import friedRice from "@/assets/home/fried-rice.webp";
import saladRoti from "@/assets/home/salad-roti.webp";
import milkTea from "@/assets/menu/milk-tea.webp";
import HalfFlower from "@/assets/png/half-flower.png";
import Image from "next/image";
import { motion } from "framer-motion";
import TransparentButton from "../TransparentButton";

export default function Memories() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  return (
    <div className="relative z-[2] py-24 lg:py-36 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-orange/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] bg-golden/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container">
        {/* Header Block */}
        <div className="w-full max-w-4xl mx-auto text-center mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0 }}
            className="inline-block"
          >
            <Image
              src={HalfFlower}
              alt="Decorative Element"
              width={100}
              height={50}
              className="mx-auto w-[50px] md:w-[70px] h-auto opacity-70 mb-8 hover:rotate-180 transition-transform duration-700"
            />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-monthoers text-xl sm:text-2xl lg:text-4xl text-orange tracking-[0.25em] uppercase leading-relaxed mb-4 max-w-2xl mx-auto"
          >
            CHURRASCO IS FOR EVERYONE TO ENJOY A BEAUTIFUL MOMENT
          </motion.h2>

          <motion.h5
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-island text-3xl md:text-5xl text-golden italic lowercase"
          >
            For the best memories
          </motion.h5>
        </div>

        {/* Section 1 - Chef Selection */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-28 lg:mb-48"
        >
          {/* Narrative Content */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <motion.span variants={itemVariants} className="text-golden text-xs uppercase tracking-[0.35em] font-semibold block">
              Exquisite Taste
            </motion.span>
            
            <motion.h3 variants={itemVariants} className="text-white font-monthoers text-3xl md:text-5xl tracking-wider uppercase leading-none">
              CHEF’S SELECTION
            </motion.h3>
            
            <motion.h4 variants={itemVariants} className="font-bernier uppercase text-xl sm:text-2xl text-orange tracking-widest">
              Only the Finest Cuts & Flavors
            </motion.h4>
            
            <motion.p variants={itemVariants} className="text-gray-300 text-sm md:text-base leading-relaxed font-light font-helvetica">
              At Churrasco, we honor Brazilian barbecue, skewered meats flame-grilled, carved at your table, and served with fresh sides and warm hospitality.
            </motion.p>
            
            <motion.div variants={itemVariants} className="pt-4 flex justify-center lg:justify-start">
              <TransparentButton
                name="Read More"
                className="border-2 border-orange hover:bg-orange hover:text-black transition-colors duration-300 text-xs px-8 py-3 uppercase tracking-widest font-semibold"
              />
            </motion.div>
          </div>

          {/* Graphics layout */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-fit">
              {/* Primary Image in Gold Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="border border-golden/25 p-2 bg-[#1a0505]/60 rounded-2xl shadow-luxury group overflow-hidden"
              >
                <Image
                  src={specialPlates}
                  alt="Churrasco premium skewered cuts special platter"
                  width={420}
                  height={650}
                  className="w-[200px] h-[300px] xxs:w-[240px] xxs:h-[360px] sm:w-[320px] sm:h-[480px] md:h-[550px] md:w-[380px] lg:h-[620px] lg:w-[400px] object-cover rounded-xl transition-transform duration-750 group-hover:scale-103"
                  priority
                />
              </motion.div>

              {/* Overlapping Image with Luxury Glow */}
              <motion.div
                initial={{ opacity: 0, x: -30, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
                className="absolute bottom-1/4 left-[-20px] sm:left-[-50px] md:left-[-60px] lg:left-[-80px] border border-golden/35 p-1.5 bg-[#100303]/90 rounded-xl shadow-glow group"
              >
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={saladRoti}
                    alt="Salad and Rumali flatbread served fresh at tableside"
                    width={220}
                    height={230}
                    className="h-auto w-[110px] sm:w-[150px] md:w-[170px] lg:w-[200px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.div>

              {/* Decorative outline accents */}
              <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-orange/40 rounded-tr-xl pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-orange/40 rounded-bl-xl pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Section 2 - Finest Cuisine */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* Graphics Layout */}
          <div className="lg:col-span-7 flex justify-center lg:justify-start">
            <div className="relative w-fit">
              {/* Primary Image in Gold Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="border border-golden/25 p-2 bg-[#1a0505]/60 rounded-2xl shadow-luxury group overflow-hidden"
              >
                <Image
                  src={friedRice}
                  alt="Churrasco flame-grilled fried rice bowls"
                  width={420}
                  height={650}
                  className="w-[200px] h-[300px] xxs:w-[240px] xxs:h-[360px] sm:w-[320px] sm:h-[480px] md:h-[550px] md:w-[380px] lg:h-[620px] lg:w-[400px] object-cover rounded-xl transition-transform duration-750 group-hover:scale-103"
                />
              </motion.div>

              {/* Overlapping Image with Luxury Glow */}
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
                className="absolute bottom-1/4 right-[-20px] sm:right-[-50px] md:right-[-60px] lg:right-[-80px] border border-golden/35 p-1.5 bg-[#100303]/90 rounded-xl shadow-glow group"
              >
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={milkTea}
                    alt="Traditional sweet milk tea refreshments"
                    width={200}
                    height={250}
                    className="w-[100px] h-[150px] sm:w-[130px] sm:h-[190px] md:w-[150px] md:h-[210px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.div>

              {/* Decorative outline accents */}
              <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-orange/40 rounded-tl-xl pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-orange/40 rounded-br-xl pointer-events-none" />
            </div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <motion.span variants={itemVariants} className="text-golden text-xs uppercase tracking-[0.35em] font-semibold block">
              Gourmet Standard
            </motion.span>
            
            <motion.h3 variants={itemVariants} className="text-white font-monthoers text-3xl md:text-5xl tracking-wider uppercase leading-none">
              FINEST CUISINE
            </motion.h3>
            
            <motion.h4 variants={itemVariants} className="font-bernier uppercase text-xl sm:text-2xl text-orange tracking-widest">
              ONLY THE FINEST FOOD & GREAT SERVICE
            </motion.h4>
            
            <motion.p variants={itemVariants} className="text-gray-300 text-sm md:text-base leading-relaxed font-light font-helvetica">
              At Churrasco, we honor Brazilian barbecue, skewered meats flame-grilled, carved at your table, and served with fresh sides and warm hospitality.
            </motion.p>
            
            <motion.div variants={itemVariants} className="pt-4 flex justify-center lg:justify-start">
              <TransparentButton
                name="Read More"
                className="border-2 border-orange hover:bg-orange hover:text-black transition-colors duration-300 text-xs px-8 py-3 uppercase tracking-widest font-semibold"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
