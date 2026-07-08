"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import churasscoHeritage from "@/assets/about/churassco-heritage.webp";
import churasscoMomentFrame from "@/assets/about/churassco-moment-frame.webp";

export default function BrandStory() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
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
    <section id="brand-story" className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2]">
      {/* Background Subtle Highlights */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-orange/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-golden/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Left Side: Overlapping Image Compositions */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[450px] sm:min-h-[600px] w-full">
            {/* Primary Large Image */}
            <motion.div
              variants={itemVariants}
              className="relative w-[70%] aspect-[3/4] rounded-2xl overflow-hidden border border-golden/25 shadow-luxury self-start z-10 mr-auto"
            >
              <Image
                src={churasscoHeritage}
                alt="Skewers of high-quality flame-grilled beef barbecue representing Churrasco traditions"
                fill
                sizes="(max-w-768px) 70vw, 35vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10" />
            </motion.div>

            {/* Overlapping Secondary Image */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9, x: 20 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  transition: { duration: 1.0, delay: 0.4 },
                },
              }}
              className="absolute right-0 bottom-4 w-[50%] aspect-[3/4] rounded-2xl overflow-hidden border border-golden/30 bg-[#1a0505] p-2 shadow-luxury z-20"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={churasscoMomentFrame}
                  alt="Smiles and warm dining memories at our restaurant"
                  fill
                  sizes="(max-w-768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Small floating branding tag */}
            <div className="absolute left-[30%] -bottom-6 bg-golden/10 border border-golden/30 backdrop-blur-md px-6 py-3 rounded-lg z-30 hidden sm:block">
              <span className="font-monthoers text-orange tracking-widest text-sm block">SINCE 2019</span>
            </div>
          </div>

          {/* Right Side: Editorial Narrative */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block">
                The Spark of an Idea
              </span>
              <h2 className="text-4xl lg:text-6xl font-monthoers text-orange tracking-wider uppercase leading-tight">
                A Spark Ignited <br />
                <span className="text-white">In The Pampas</span>
              </h2>
              <div className="w-16 h-[2px] bg-golden/40 my-6" />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 text-gray-300 font-light leading-relaxed text-base">
              <p className="first-letter:text-5xl first-letter:font-monthoers first-letter:text-orange first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                Our story began not in a kitchen, but around a roaring campfire in the high plains of Southern Brazil. There, beneath a canopy of stars, we witnessed the ancient art of the gaúchos—brave cattlemen who roasted skewered meats over glowing embers, seasoned only with coarse salt and shared with wild laughter. It was a dining ritual of raw simplicity, authentic passion, and profound community.
              </p>
              <p>
                Determined to bring this authentic rodizio experience to Dhaka, we established Churrasco. We wanted to create more than just a place to dine; we set out to build a sanctuary where fire, flavor, and hospitality unite.
              </p>
              <p>
                Every slow-cooked cut we slice at your table is a tribute to that campfire, a testament to culinary craftsmanship, and an invitation to gather and celebrate life's moments together.
              </p>
            </motion.div>

            {/* Inspirational Quote block */}
            <motion.div
              variants={itemVariants}
              className="border-l-2 border-golden/40 pl-6 italic text-golden/90 font-light text-lg"
            >
              "We do not just grill meat. We honor a centuries-old tradition where fire binds people together in celebration."
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
