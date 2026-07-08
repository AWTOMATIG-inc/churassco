"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function InteractiveMap({ branch }) {
  if (!branch) return null;

  return (
    <section id="map-section" className="py-16 bg-[#100303] border-t border-golden/10">
      <div className="container max-w-6xl">
        <div className="text-center mb-10">
          <span className="text-golden uppercase tracking-[0.25em] text-xs font-semibold block mb-2">
            Map & Navigation
          </span>
          <h3 className="font-monthoers text-2xl sm:text-3xl text-white tracking-wider uppercase">
            {branch.name} Location
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm font-light mt-2 max-w-md mx-auto">
            {branch.address}
          </p>
        </div>

        {/* Map Container Frame */}
        <div className="border border-golden/25 p-2 bg-black/50 rounded-3xl shadow-luxury overflow-hidden w-full mb-10 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <iframe
                src={branch.mapEmbedUrl}
                width="100%"
                height="450"
                allowFullScreen=""
                className="border-0 w-full h-[350px] sm:h-[450px] lg:h-[550px] rounded-2xl grayscale invert contrast-125 brightness-75 transition-all duration-700 hover:grayscale-0 hover:invert-0 hover:contrast-100 hover:brightness-100"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${branch.name} Google Map`}
              ></iframe>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Directions Button */}
        <div className="flex justify-center">
          <a
            href={branch.mapDirectionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-border-golden bg-black/60 px-10 py-4 text-xs uppercase tracking-widest text-golden font-bold rounded-lg hover:shadow-glow hover:text-orange transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8m-9-3.75h.008v.008H6V11.25Zm.008 3h.008v.008H6V14.25Zm.008 3h.008v.008H6v-.008Zm3-6h.008v.008H9V11.25Zm.008 3h.008v.008H9V14.25Zm.008 3h.008v.008H9v-.008Zm3-6h.008v.008h-.008V11.25Zm.008 3h.008v.008h-.008V14.25Zm.008 3h.008v.008h-.008v-.008Zm3-6h.008v.008h-.008V11.25Zm.008 3h.008v.008h-.008V14.25Zm.008 3h.008v.008h-.008v-.008Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.682 3.682a.75.75 0 0 0-1.06 0l-12 12a.75.75 0 0 0 1.06 1.06l12-12a.75.75 0 0 0 0-1.06Z" />
            </svg>
            <span>Get Directions on Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
