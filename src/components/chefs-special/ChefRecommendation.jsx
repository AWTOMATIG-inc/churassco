"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import chefPortrait from "@/assets/about/chef-portrait.png";

export default function ChefRecommendation() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 relative overflow-hidden z-[2] border-t border-white/5">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-orange/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Chef Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative border border-golden/30 p-2 bg-[#1a0505] rounded-3xl shadow-luxury w-full max-w-[360px] aspect-[3/4] overflow-hidden">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/35">
                <Image
                  src={chefPortrait}
                  alt="Churrasco Signature Chef Portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover object-top transition-transform duration-700 hover:scale-103"
                />
              </div>
            </div>
          </div>

          {/* Text/Quote Column */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6 text-center lg:text-left">
            <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block">
              Chef's Selection
            </span>
            <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
              The Masterwork Skewer
            </h3>
            <div className="w-16 h-[2px] bg-golden/40 my-6 mx-auto lg:mx-0" />

            {/* Testimonial Quote */}
            <div className="relative space-y-4">
              <span className="text-golden/20 font-serif text-8xl leading-none absolute -top-8 -left-4 select-none pointer-events-none">
                “
              </span>
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed italic font-light pt-2 relative z-10">
                "For me, our Chef's Special Platter is more than just dinner—it is the soul of Brazilian cooking. By seasoning our hand-cut premium meats with nothing but coarse sea salt and slow-roasting them over open flames, we honor the gaúcho campfire tradition. There is a raw, pure magic in carving the juicy, smoky cuts straight off the metal skewer directly onto your hot plate."
              </p>
            </div>

            {/* Author details */}
            <div className="pt-6 border-t border-white/5 flex flex-col items-center lg:items-start gap-1">
              <h5 className="text-white font-monthoers tracking-widest text-base uppercase font-semibold">
                Chef's Masterwork Recommendation
              </h5>
              <span className="text-xs text-golden uppercase tracking-wider font-medium">
                Brazilian Wood-Fired Culinary Specialist
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
