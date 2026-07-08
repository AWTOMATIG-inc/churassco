"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import rodizioDining from "@/assets/about/rodizio-dining.png";
import ButtonWithBorder from "../ButtonWithBorder";

export default function SignatureExperience() {
  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative z-[2] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-golden/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Side: Editorial Text and Features */}
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-8">
            <div className="space-y-4">
              <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block">
                The Signature Ritual
              </span>
              <h2 className="text-4xl lg:text-6xl font-monthoers text-orange tracking-wider uppercase leading-none">
                An Unrivaled <br />
                <span className="text-white">Culinary Theatre</span>
              </h2>
              <div className="w-16 h-[2px] bg-golden/40 my-6" />
            </div>

            <p className="text-gray-300 text-base leading-relaxed font-light font-helvetica">
              At Churrasco, dining is not passive. It is an immersive performance, a culinary theatre where your table is the stage and our passadors are the actors.
            </p>
            
            <p className="text-gray-300 text-base leading-relaxed font-light font-helvetica">
              Our master carvers move gracefully throughout the dining room, carrying massive skewers of slow-roasted meats. With absolute precision, they carve succulent slices of prime picanha, garlic-infused sirloin, pasture-raised lamb chops, and caramelized cinnamon pineapple directly onto your hot plate.
            </p>

            {/* Token UX Highlight */}
            <div className="bg-[#1a0505]/60 border border-golden/10 rounded-xl p-6 space-y-4">
              <h4 className="font-monthoers text-white uppercase text-lg tracking-wider">
                The Dance of the Red & Green Token
              </h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                You control the pace of this endless culinary parade with an elegant two-sided card at your table. Flip to <strong className="text-emerald-500 font-semibold">Green</strong> to invite our passadors with hot skewers, or turn to <strong className="text-orange font-semibold">Red</strong> to pause, savor, and enjoy conversation.
              </p>
            </div>

            <div className="pt-4">
              <ButtonWithBorder
                name="Reserve Your Table"
                link={true}
                href="/book-table"
                className="px-8 py-3"
              />
            </div>
          </div>

          {/* Right Side: High-End Image Composition */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="border border-golden/30 p-2 bg-black/40 rounded-3xl shadow-luxury relative w-full aspect-[4/3] overflow-hidden"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={rodizioDining}
                  alt="Premium tableside Rodizio carving of grilled meat cuts"
                  fill
                  sizes="(max-w-768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              </div>
              
              {/* Decorative Corner Borders */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-golden/65 pointer-events-none rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-golden/65 pointer-events-none rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-golden/65 pointer-events-none rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-golden/65 pointer-events-none rounded-br-lg" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
