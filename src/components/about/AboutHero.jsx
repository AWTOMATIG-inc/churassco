"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import homeBanner from "@/assets/about/churassco-brand.webp";
import ButtonWithBorder from "../ButtonWithBorder";

export default function AboutHero() {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById("brand-story");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={homeBanner}
            alt="Authentic Churrasco premium steakhouse atmosphere banner"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        {/* Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-[#100303]/45 to-black/75 z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#100303]/85 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="text-golden font-helvetica tracking-[0.4em] text-xs sm:text-sm font-semibold uppercase block mb-4">
            Established in Pride & Tradition
          </span>

          {/* Luxury Combined Typography */}
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-monthoers text-orange uppercase tracking-wider leading-none mt-2 drop-shadow-lg">
            OUR HERITAGE
          </h1>

          <span className="font-island text-3xl sm:text-5xl text-golden italic font-light block my-4 lowercase">
            the flame, the knife, the legacy
          </span>

          <p className="mt-6 text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-light font-helvetica">
            From the vast gaucho pasturelands of South America to the vibrant culinary heart of Khilgaon.
            We invite you into a sensory journey crafted in smoke, coarse sea salt, and unmatched passion.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ButtonWithBorder
              name="Experience The Fire"
              link={true}
              href="/book-table"
              className="px-10 py-3 text-base"
            />
            <button
              onClick={scrollToNextSection}
              className="text-white hover:text-golden uppercase tracking-widest text-xs font-semibold py-2 px-6 transition-colors duration-300 font-helvetica cursor-pointer"
            >
              Discover Our Story &rarr;
            </button>
          </div>
        </motion.div>
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-[10px] text-golden/60 tracking-[0.3em] font-semibold uppercase transition-all duration-300 group-hover:text-golden group-hover:tracking-[0.4em]">
          Scroll Down
        </span>
        <div className="w-[20px] h-[34px] border-2 border-golden/40 rounded-full flex justify-center p-1 group-hover:border-golden transition-colors duration-300">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.8,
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
