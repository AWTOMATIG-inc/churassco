"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ctaBanner from "@/assets/about/churassco-brand.webp";
import ButtonWithBorder from "../ButtonWithBorder";

export default function AboutCTA() {
  return (
    <section className="relative py-24 lg:py-40 overflow-hidden flex items-center justify-center">
      {/* Background with parallax zoom effect */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.div
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1.0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={ctaBanner}
            alt="Warm atmosphere inside Churrasco steakhouse"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-black/65 to-[#100303] z-10 backdrop-blur-[4px]" />
      </div>

      <div className="relative z-20 container mx-auto px-6 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-golden uppercase tracking-[0.4em] text-xs font-semibold block">
            A Table Awaits You
          </span>
          
          <h2 className="font-monthoers text-4xl sm:text-6xl lg:text-7xl text-orange tracking-wider uppercase leading-none">
            Taste the Fire <br />
            <span className="text-white">Feel the Passion</span>
          </h2>
          
          <div className="w-16 h-[2px] bg-golden/40 mx-auto my-6" />
          
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed font-helvetica">
            Gather around our hearth and experience the authentic South American Gaucho dining ritual right in Dhaka. Allow us to serve you with warm hearts and sharp knives.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ButtonWithBorder
              name="Reserve Your Table"
              link={true}
              href="/book-table"
              className="px-10 py-3 text-base"
            />
            <ButtonWithBorder
              name="Explore The Menu"
              link={true}
              href="/menu"
              className="px-10 py-3 text-base bg-transparent hover:bg-golden/10 border-golden/40"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
