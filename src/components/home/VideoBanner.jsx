"use client";

import videoBanner from "@/assets/home/heritage-home-banner.webp";
import Image from "next/image";
import { motion } from "framer-motion";

export default function VideoBanner() {
  return (
    <div className="container py-16 lg:py-24 relative z-[2]">
      {/* Editorial Picture Frame Layout */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="max-w-6xl mx-auto border border-golden/20 p-2 sm:p-3 bg-[#1a0505]/40 rounded-3xl shadow-luxury group overflow-hidden"
      >
        <div className="relative w-full max-h-[500px] overflow-hidden rounded-2xl">
          <Image
            src={videoBanner}
            alt="Churrasco flame-grilling heritage visual presentation video banner"
            className="w-full h-auto object-cover transition-transform duration-[12s] ease-out group-hover:scale-105"
            priority={false}
          />
          {/* Subtle vignette layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#100303]/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}
