"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import chefPortrait from "@/assets/about/chef-portrait.png";

export default function ChefStory() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 border-t border-b border-golden/10 relative z-[2] overflow-hidden">
      {/* Editorial layout grids */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait and Quote */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-golden/20 bg-[#100303] p-2 shadow-luxury"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={chefPortrait}
                  alt="Chef Carlos Alvarez, Master Churrasqueiro"
                  fill
                  sizes="(max-w-768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Float signature detail */}
            <div className="absolute -bottom-6 right-6 bg-body border border-golden/30 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg z-20">
              <span className="font-island text-3xl text-golden block leading-none">
                Carlos Alvarez
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gray-400 block mt-1 font-semibold">
                Master Churrasqueiro
              </span>
            </div>
          </div>

          {/* Right Column: Narrative Biography */}
          <div className="lg:col-span-7 space-y-8 lg:pl-6">
            <div className="space-y-4">
              <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block">
                Meet The Craftsman
              </span>
              <h2 className="text-4xl lg:text-5xl font-monthoers text-orange tracking-wider uppercase">
                Chef Carlos Alvarez
              </h2>
              <h3 className="text-sm uppercase tracking-widest text-gray-400 font-light font-helvetica -mt-2">
                CULINARY DIRECTOR & MASTER GAÚCHO
              </h3>
              <div className="w-16 h-[2px] bg-golden/40 my-4" />
            </div>

            {/* Stylized Quote Block */}
            <blockquote className="font-serif italic text-golden/90 text-lg border-l-2 border-golden/55 pl-6 py-1 leading-relaxed">
              "Fire is an honest medium. It does not hide flaws; it only reveals the true soul of the ingredient."
            </blockquote>

            <div className="space-y-6 text-gray-300 font-light leading-relaxed text-sm sm:text-base">
              <p>
                Born and raised in the heart of Rio Grande do Sul—the birthplace of gaúcho culture in Southern Brazil—Chef Carlos Alvarez learned the secrets of live-fire cooking from his grandfather. For over two decades, Carlos has traveled across South America, mastering the delicate relationship between flame, smoke, and seasoning.
              </p>
              <p>
                In 2019, Chef Carlos joined Churrasco as Culinary Director, bringing his lifetime of experience, custom knives, and family recipes to Dhaka. Under his guidance, our kitchen preserves old-world gaucho secrets while elevating them to contemporary luxury standards.
              </p>
            </div>

            {/* Chef Credentials Grid */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
              <div>
                <h5 className="font-monthoers text-orange uppercase tracking-wider text-base">20+ Years</h5>
                <p className="text-xs text-gray-400 font-light mt-1 uppercase tracking-wider">Fire-Grilling Expertise</p>
              </div>
              <div>
                <h5 className="font-monthoers text-orange uppercase tracking-wider text-base">Rio Grande do Sul</h5>
                <p className="text-xs text-gray-400 font-light mt-1 uppercase tracking-wider">Traditional Training</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
