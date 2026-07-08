"use client";

import { motion } from "framer-motion";

const ingredients = [
  {
    id: 1,
    title: "Premium Cuts",
    desc: "We source only premium, hand-selected marbled cuts of beef, lamb, and chicken, aged to peak tenderness for deep beefy notes and buttery texture.",
    stat: "Prime Grade",
  },
  {
    id: 2,
    title: "Coarse Salt",
    desc: "True to gaúcho heritage, we season our cuts solely with hand-harvested coarse rock salt. It seals in the juices and creates a beautiful, savory crust.",
    stat: "100% Sea Salt",
  },
  {
    id: 3,
    title: "Hardwood Fire",
    desc: "We grill over open flames fueled by selected seasoned hardwoods and charcoal, imparting an authentic smoky, charred flavor signature.",
    stat: "Natural Wood",
  },
  {
    id: 4,
    title: "Signature Sides",
    desc: "Our side dishes and house-made sauces, like our freshly blended chimichurri, are prepared fresh daily using local, organic ingredients.",
    stat: "Fresh Daily",
  },
];

export default function IngredientsStory() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 relative overflow-hidden z-[2] border-t border-white/5">
      {/* Background Accent */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative introduction */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block">
              Honest Sourcing
            </span>
            <h3 className="font-monthoers text-3xl lg:text-5xl text-orange tracking-wider uppercase leading-tight">
              Purity of <br />
              <span className="text-white">Ingredients</span>
            </h3>
            <div className="w-16 h-[2px] bg-golden/40 my-6" />
            <p className="text-gray-300 font-light leading-relaxed text-sm">
              We believe that exceptional dining begins at the source. There are no heavy marinades or maskings in our kitchen—only the pure taste of flame-grilled perfection.
            </p>
          </div>

          {/* Sourcing pillars grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {ingredients.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
                className="p-6 sm:p-8 bg-[#100303]/80 border border-golden/10 rounded-2xl relative group hover:border-golden/40 transition-all duration-300 hover:shadow-luxury"
              >
                {/* Visual quote or item tag */}
                <div className="absolute top-4 right-6 text-golden/30 text-xs font-monthoers tracking-widest group-hover:text-golden/80 transition-colors duration-300">
                  {item.stat}
                </div>

                <div className="space-y-4 mt-2">
                  <h4 className="font-monthoers text-lg text-white tracking-widest uppercase group-hover:text-orange transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
