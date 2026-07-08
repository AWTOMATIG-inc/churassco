"use client";

import { motion } from "framer-motion";
import ButtonWithBorder from "../ButtonWithBorder";

export default function SpecialsCTA() {
  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2] flex items-center justify-center">
      {/* Background Accent Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange/5 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" />

      <div className="container relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="bg-[#1a0505]/75 border border-golden/25 backdrop-blur-md rounded-3xl p-8 sm:p-12 lg:p-16 shadow-luxury space-y-8"
        >
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block">
            Exclusive Seating
          </span>

          <h2 className="font-monthoers text-3xl sm:text-5xl lg:text-7xl text-white uppercase tracking-wider leading-none">
            Taste The Art Of <br />
            <span className="text-orange">Fine Flame-Grilling</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Reserve your tableside rodizio experience today. Allow our skilled chefs to serve succulent cuts of premium Brazilian barbecue, grilled fresh over hardwood embers and carved right before your eyes.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ButtonWithBorder
              name="Reserve Your Table"
              link={true}
              href="/book-table"
              className="px-10 py-3 text-base"
            />
            <a
              href="/menu/salad-and-kebab"
              className="text-white hover:text-golden uppercase tracking-widest text-xs font-semibold py-2 px-6 transition-colors duration-300 font-helvetica cursor-pointer"
            >
              Explore Full Menu &rarr;
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
