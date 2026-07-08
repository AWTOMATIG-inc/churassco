"use client";

import { motion } from "framer-motion";
import { Branches } from "@/constants/contact_data";

export default function BranchDirectory({ activeBranchId, onSelectBranch }) {
  return (
    <section className="py-20 bg-[#180505]/30 border-t border-golden/10">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Our Outlets
          </span>
          <h2 className="font-monthoers text-3xl sm:text-4xl md:text-5xl text-orange tracking-wider uppercase">
            CHURRASCO BRANCHES
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-400 text-sm leading-relaxed font-light">
            Select a location below to view its opening schedule, contact info, and update the interactive map coordinate guide.
          </p>
        </div>

        {/* Branch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {Branches.map((branch, index) => {
            const isActive = activeBranchId === branch.id;
            return (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                onClick={() => onSelectBranch(branch.id)}
                className={`cursor-pointer rounded-3xl p-8 sm:p-10 transition-all duration-500 shadow-luxury flex flex-col justify-between border relative overflow-hidden group ${
                  isActive
                    ? "bg-black/60 border-golden shadow-glow"
                    : "bg-[#1a0505]/40 border-golden/15 hover:border-golden/40 hover:bg-black/25"
                }`}
              >
                {/* Coming Soon Indicator Badge */}
                {branch.isComingSoon && (
                  <div className="absolute top-4 right-4 bg-orange/20 border border-orange/40 text-orange text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    Atelier Preview
                  </div>
                )}

                <div>
                  {/* Branch Heading */}
                  <span className="text-golden text-xs uppercase tracking-[0.2em] font-semibold block mb-2">
                    {branch.tagline}
                  </span>
                  <h3 className="font-monthoers text-2xl sm:text-3xl text-white tracking-wider uppercase mb-6 group-hover:text-orange transition-colors duration-300">
                    {branch.name}
                  </h3>

                  <div className="w-8 h-[1px] bg-golden/30 mb-6"></div>

                  {/* Branch Details */}
                  <div className="space-y-4 text-xs sm:text-sm text-gray-300 font-light">
                    <p className="flex items-start gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-orange flex-shrink-0 mt-0.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                      <span>{branch.address}</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-orange flex-shrink-0">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.183-4.162-6.985-6.985l1.293-.97c.362-.271.528-.733.417-1.173L6.763 3.22a1.062 1.062 0 0 0-1.09-1.097H4.5a2.25 2.25 0 0 0-2.25 2.25v1.372Z" />
                      </svg>
                      <a href={`tel:${branch.phone}`} className="hover:text-golden transition-colors duration-300">
                        {branch.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-orange flex-shrink-0">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                      <a href={`mailto:${branch.email}`} className="hover:text-golden transition-colors duration-300">
                        {branch.email}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Card footer details and status indicator */}
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${branch.isComingSoon ? "bg-orange animate-pulse" : "bg-green-500"}`}></span>
                    <span className="text-[10px] tracking-widest text-white/50 uppercase font-semibold">
                      {branch.isComingSoon ? "Private bookings only" : "Fully Operational"}
                    </span>
                  </div>

                  <span className={`text-[11px] uppercase tracking-widest font-bold ${isActive ? "text-golden" : "text-white/40 group-hover:text-white transition-colors duration-300"}`}>
                    {isActive ? "Active Selection" : "View Map Guide"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
