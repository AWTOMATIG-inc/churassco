"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContactFAQs } from "@/constants/contact_data";

export default function ContactFAQ() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 bg-[#100303] border-t border-golden/10">
      <div className="container max-w-4xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Assistance Guide
          </span>
          <h2 className="font-monthoers text-3xl sm:text-4xl md:text-5xl text-white tracking-wider uppercase">
            COMMON INQUIRIES
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-400 text-sm leading-relaxed font-light">
            Find answers to our guests' most frequent inquiries regarding rodizio dining, parking concierge, and private celebrations.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {ContactFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border-b border-golden/15 pb-4 last:border-0 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between py-4 text-left group cursor-pointer"
                >
                  <span className={`font-helvetica font-semibold text-sm sm:text-base uppercase tracking-wider transition-colors duration-300 ${
                    isOpen ? "text-orange" : "text-white group-hover:text-golden"
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus Icon */}
                  <span className={`flex-shrink-0 ml-4 p-1 border border-golden/20 rounded-full group-hover:border-golden/50 transition-colors duration-300 ${
                    isOpen ? "text-orange border-orange/40" : "text-golden"
                  }`}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className={`size-4 transform transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="py-2 pr-8 text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
