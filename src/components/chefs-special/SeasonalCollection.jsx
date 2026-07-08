"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import chickenBotiKebab from "@/assets/menu/chicken-boti-kebab.webp";
import donerKebab from "@/assets/menu/doner-kebab.webp";
import friedStuff from "@/assets/menu/fried-stuff.webp";

const seasonalItems = [
  {
    id: 1,
    name: "Flame-Grilled Skewers",
    tag: "Wood-Fired Signature",
    desc: "Boneless chicken thigh chunks marinated in yogurt, raw mustard, and hot local spices, slowly grilled over glowing charcoal embers.",
    image: chickenBotiKebab,
  },
  {
    id: 2,
    name: "Crispy Sides & Wings",
    tag: "Savory Starter",
    desc: "Zesty Lemon Chili, spicy glazed Buffalo, or Creamy Cheddar wings fried crisp and seasoned with hand-harvested sea salt.",
    image: friedStuff,
  },
  {
    id: 3,
    name: "Traditional Spit Carvings",
    tag: "Spit-Roasted Classic",
    desc: "Tender, savory layers of beef or chicken roast basted with garlic oil, slowly carved and wrapped in toasted warm flatbreads.",
    image: donerKebab,
  },
];

export default function SeasonalCollection() {
  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2]">
      {/* Background Ambient Lights */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-golden/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-orange/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Curated Selections
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Signature House Specialties
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {seasonalItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="group relative flex flex-col bg-[#1a0505]/75 border border-golden/20 rounded-2xl overflow-hidden shadow-luxury transition-all duration-300 hover:border-golden/50 hover:shadow-glow"
            >
              {/* Image box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-750 group-hover:scale-105"
                />
                {/* Visual shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-[#100303]/20 to-transparent z-10" />
                <span className="absolute top-4 left-4 z-20 bg-orange/90 text-white font-helvetica uppercase tracking-widest text-[9px] px-3 py-1 rounded font-bold shadow-md">
                  {item.tag}
                </span>
              </div>

              {/* Text content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h4 className="font-monthoers text-xl text-white tracking-wide uppercase transition-colors duration-300 group-hover:text-orange">
                    {item.name}
                  </h4>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-golden uppercase tracking-widest font-semibold">
                    100% Authentic
                  </span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider">
                    Fresh Daily
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
