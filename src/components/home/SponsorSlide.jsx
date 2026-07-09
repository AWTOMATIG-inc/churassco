"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

const clientLogos = [
  { id: 1, logo: "/images/sponsor/band-logo.png" },
  { id: 2, logo: "/images/sponsor/band-logo.png" },
  { id: 3, logo: "/images/sponsor/band-logo.png" },
  { id: 4, logo: "/images/sponsor/band-logo.png" },
  { id: 5, logo: "/images/sponsor/band-logo.png" },
  { id: 6, logo: "/images/sponsor/band-logo.png" },
  { id: 7, logo: "/images/sponsor/band-logo.png" },
  { id: 8, logo: "/images/sponsor/band-logo.png" },
];

export default function SponsorSlide() {
  return (
    <div className="py-16 lg:py-24 relative z-10 border-t border-b border-golden/10 bg-[#100303]/40">
      {/* Narrative Section Header */}
      <div className="text-center w-[90%] lg:w-[60%] xl:w-[50%] mx-auto mb-12 lg:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-monthoers text-xl sm:text-2xl md:text-3xl lg:text-5xl uppercase text-white tracking-widest leading-tight"
        >
          DEDICATED TO THE ART & SCIENCE OF CONTEMPORARY CUISINE
        </motion.h2>
        
        <motion.h4
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="font-monthoers text-lg sm:text-xl lg:text-2xl text-orange tracking-widest mt-4 uppercase"
        >
          for modern restaurateurs
        </motion.h4>
      </div>

      {/* Marquee Banner */}
      <div className="border-t border-b border-golden/15 py-8 bg-[#1a0505]/60 backdrop-blur-sm">
        <Marquee
          speed={45}
          gradient={false}
          autoFill={true}
        >
          <ul className="flex gap-x-12 md:gap-x-20 items-center px-4">
            {clientLogos.map((logos) => (
              <li key={logos.id} className="flex-shrink-0 transition-opacity duration-300 hover:opacity-100">
                <Image
                  src={logos.logo}
                  width={140}
                  height={40}
                  className="h-8 md:h-10 object-contain opacity-60 transition-all duration-300 hover:opacity-100 brightness-0 invert"
                  style={{ width: "auto", height: "auto" }}
                  alt="service-partner logo"
                />
              </li>
            ))}
          </ul>
        </Marquee>
      </div>
    </div>
  );
}
