"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import churasscoStory from "@/assets/about/churassco-story.jpg";
import gauchoGrill from "@/assets/about/gaucho-grill.png";
import restaurantInside from "@/assets/cards/resturant-inside.jpg";

export default function VisualStorytelling() {
  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative z-[2] overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-golden/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Visual Craft
          </span>
          <h2 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            A Feast for the Senses
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Every flickering spark, every custom carve, every table setting is carefully curated to transport you.
          </p>
        </div>

        {/* Immersive Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">
          
          {/* Main Left Image (Food Philosophy) */}
          <div className="md:col-span-5 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border border-golden/25 bg-black/40 p-2 rounded-2xl shadow-luxury relative w-full aspect-[4/5] overflow-hidden"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={churasscoStory}
                  alt="Succulent prime meat cuts slow-cooking on swords"
                  fill
                  sizes="(max-w-768px) 100vw, 35vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>

          {/* Center Large Overlap Image (Gaucho Flame Grill) */}
          <div className="md:col-span-4 md:-ml-8 md:-mr-8 relative z-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.2 }}
              className="border-2 border-golden/45 bg-[#1a0505] p-2.5 rounded-3xl shadow-luxury relative w-full aspect-[1/1] overflow-hidden"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={gauchoGrill}
                  alt="Artisanal open fire pit with flame-cooked meats"
                  fill
                  sizes="(max-w-768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* Right Smaller Image (Restaurant Ambiance) */}
          <div className="md:col-span-3 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="border border-golden/25 bg-black/40 p-2 rounded-2xl shadow-luxury relative w-full aspect-[4/5] overflow-hidden"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={restaurantInside}
                  alt="Inside view of Churrasco luxury steakhouse dining room"
                  fill
                  sizes="(max-w-768px) 100vw, 20vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
