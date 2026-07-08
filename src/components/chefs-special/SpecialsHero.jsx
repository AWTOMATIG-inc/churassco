"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import homeBanner from "@/assets/banners/home-banner.jpg";
import ButtonWithBorder from "../ButtonWithBorder";

export default function SpecialsHero() {
  const scrollToNext = () => {
    const nextEl = document.getElementById("philosophy");
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[650px] overflow-hidden flex items-center justify-center">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 2.0, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={homeBanner}
            alt="Chef's flame-grilled masterworks atmosphere"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        {/* Luxury Vignettes & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-[#100303]/45 to-black/75 z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#100303]/90 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="text-golden font-helvetica tracking-[0.35em] text-xs sm:text-sm font-semibold uppercase block mb-4">
            Curated Culinary Masterpieces
          </span>

          {/* Luxury Headings */}
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-monthoers text-orange uppercase tracking-wider leading-none mt-2 drop-shadow-xl">
            CHEF'S SIGNATURES
          </h1>

          <span className="font-island text-3xl sm:text-5xl lg:text-6xl text-golden italic font-light block my-4 lowercase">
            crafted by hand, kissed by open flame
          </span>

          <p className="mt-6 text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-light font-helvetica">
            Step into a realm of smoke and luxury. Explore an exclusive collection of prime hand-cut meats, seasonal ingredients, and culinary storytelling grilled fresh and served off the glowing skewer.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ButtonWithBorder
              name="Reserve Your Table"
              link={true}
              href="/book-table"
              className="px-10 py-3 text-base"
            />
            <button
              onClick={scrollToNext}
              className="text-white hover:text-golden uppercase tracking-widest text-xs font-semibold py-2 px-6 transition-colors duration-300 font-helvetica cursor-pointer"
            >
              Begin Journey &rarr;
            </button>
          </div>
        </motion.div>
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-[10px] text-golden/60 tracking-[0.3em] font-semibold uppercase transition-all duration-300 group-hover:text-golden group-hover:tracking-[0.4em]">
          Discover Specials
        </span>
        <div className="w-[20px] h-[34px] border-2 border-golden/40 rounded-full flex justify-center p-1 group-hover:border-golden transition-colors duration-300">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 2.0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-golden rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
