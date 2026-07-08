"use client";

import { motion } from "framer-motion";

const pairings = [
  {
    id: 1,
    meat: "Prime Flame-Grilled Beef",
    pairing: "Chilled Mint Cold Tea",
    desc: "The sharp citrus nodes and crisp mint in our cold-brewed lemon tea cut beautifully through the rich marbling of our flame-grilled beef, cleansing the palate.",
    tag: "Contrast Pairing",
  },
  {
    id: 2,
    meat: "Spicy Chicken Boti Kebab",
    pairing: "Sweetened Creamy Milk Tea",
    desc: "Our cardamom-infused milk tea, caramelized with brown sugar, offers a cooling sweet contrast that balances the hot local mustard spices of the boti kebab.",
    tag: "Balance Pairing",
  },
  {
    id: 3,
    meat: "Gourmet Cashew Salad",
    pairing: "Crispy Golden Quail",
    desc: "Crispy seasoned deep-fried quail serves as a wonderful warm, savory protein side to complement the sweet chili glaze of our toasted cashew salad.",
    tag: "Texture Harmony",
  },
];

export default function PairingSuggestions() {
  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2]">
      {/* Background Accent */}
      <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-golden/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="container">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Palate Harmony
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Signature Pairing Experiences
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {pairings.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="bg-[#1a0505]/65 border border-golden/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-golden/50 hover:shadow-luxury transition-all duration-300 relative group"
            >
              <div className="absolute top-4 right-6 bg-golden/10 border border-golden/30 text-golden text-[8px] uppercase tracking-widest px-2.5 py-0.5 rounded font-semibold">
                {item.tag}
              </div>

              <div className="space-y-4 mt-4">
                <div className="space-y-1">
                  <h4 className="font-monthoers text-sm text-gray-400 uppercase tracking-widest">
                    {item.meat}
                  </h4>
                  <div className="text-white font-monthoers text-xl tracking-wide uppercase transition-colors duration-300 group-hover:text-orange">
                    {item.pairing}
                  </div>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500 font-medium">
                <span className="uppercase tracking-widest text-golden/70">
                  Palate Guide
                </span>
                <span>
                  100% Curated
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
