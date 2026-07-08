"use client";

import { motion } from "framer-motion";

const AWARDS = [
  {
    year: "2023",
    title: "Best Premium Steakhouse",
    org: "Dhaka Culinary Guild",
  },
  {
    year: "2022",
    title: "Authentic Rodizio Seal",
    org: "Brazilian Gastronomy Union",
  },
  {
    year: "2024",
    title: "Five-Star Gastronomy Award",
    org: "The Daily Foodies Guild",
  },
  {
    year: "2025",
    title: "Excellence in Service Award",
    org: "Hospitality Standards Bd",
  },
];

export default function Awards() {
  return (
    <section className="py-16 bg-[#100303] border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-golden uppercase tracking-[0.25em] text-[10px] font-semibold block mb-2">
            Awards & Recognition
          </span>
          <h3 className="font-monthoers text-xl md:text-2xl text-white tracking-widest uppercase">
            RECOGNIZED FOR CRAFTSMANSHIP
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border border-golden/20 hover:border-golden/45 bg-[#1a0505]/45 rounded-xl p-6 text-center flex flex-col justify-center items-center group shadow-md transition-colors duration-300"
            >
              {/* Gold Laurel Icon Graphic */}
              <div className="w-12 h-12 rounded-full border border-golden/40 flex items-center justify-center mb-3 group-hover:border-golden transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-5 h-5 text-golden group-hover:text-orange transition-colors duration-300"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>

              <span className="text-[10px] font-bold text-orange tracking-widest block mb-1">
                {award.year}
              </span>
              <h4 className="font-monthoers text-white uppercase text-xs sm:text-sm tracking-wider mb-1 line-clamp-1">
                {award.title}
              </h4>
              <p className="text-[10px] text-gray-500 font-light font-helvetica uppercase tracking-widest">
                {award.org}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
