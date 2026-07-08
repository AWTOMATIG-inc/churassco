"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function QuickContact() {
  const actions = [
    {
      title: "Reserve a Table",
      desc: "Instantly request a tableside carving experience",
      btnText: "Reserve Now",
      href: "/book-table",
      isExternal: false,
      style: "border-orange text-orange hover:bg-orange hover:text-black",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-orange group-hover:text-black transition-colors duration-300">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
        </svg>
      )
    },
    {
      title: "WhatsApp Concierge",
      desc: "Chat directly with our host for quick answers",
      btnText: "Open WhatsApp",
      href: "https://wa.me/8801855557586",
      isExternal: true,
      style: "border-green-500/60 text-green-500 hover:bg-green-500 hover:text-black",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="size-6 text-green-500 group-hover:text-black transition-colors duration-300">
          <path d="M12.012 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 1.722.447 3.395 1.295 4.873l-1.373 5.012 5.127-1.344A9.704 9.704 0 0 0 12.012 21.75c5.385 0 9.75-4.365 9.75-9.75s-4.365-9.75-9.75-9.75Zm0 1.5c4.562 0 8.25 3.688 8.25 8.25S16.574 20.25 12.012 20.25c-1.554 0-3.082-.44-4.42-1.272l-.317-.197-3.067.804.819-2.986-.217-.346A8.196 8.196 0 0 1 3.762 12c0-4.562 3.688-8.25 8.25-8.25Zm-3.52 3.23a.75.75 0 0 0-.53.22c-.22.22-.575.592-.575 1.44s.622 1.666.708 1.782c.086.116 1.223 1.867 2.964 2.617.414.18.737.288.989.367.415.132.793.113 1.092.069.333-.05.7-.288.798-.567.098-.28.098-.518.069-.567-.03-.05-.11-.08-.23-.14-.12-.06-.7-.346-.808-.385-.108-.04-.187-.06-.266.06-.08.12-.307.385-.376.463-.07.078-.138.087-.258.027-.12-.06-.507-.187-.966-.596-.356-.318-.596-.71-.666-.83-.07-.12-.007-.185.053-.245.054-.053.12-.14.18-.21.06-.07.08-.12.12-.2.04-.08.02-.15-.01-.21-.03-.06-.266-.64-.365-.88-.096-.233-.191-.202-.263-.205a2.535 2.535 0 0 0-.156-.005Z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-16 bg-[#180505]/20 border-t border-golden/10">
      <div className="container max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {actions.map((act, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="luxury-glass p-8 rounded-2xl border border-golden/15 flex flex-col sm:flex-row items-center gap-6 group hover:border-golden/40 transition-all duration-300"
            >
              {/* Icon Circle */}
              <div className="p-4 bg-black/50 border border-golden/20 rounded-full flex-shrink-0 group-hover:border-orange/30 transition-colors duration-300">
                {act.icon}
              </div>

              {/* Text & Button */}
              <div className="text-center sm:text-left space-y-3 flex-grow">
                <h4 className="font-monthoers text-lg sm:text-xl text-white tracking-wide uppercase">
                  {act.title}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                  {act.desc}
                </p>
                <div className="pt-2">
                  {act.isExternal ? (
                    <a
                      href={act.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block border text-[11px] uppercase tracking-widest font-semibold py-2 px-6 rounded-md transition-all duration-300 cursor-pointer ${act.style}`}
                    >
                      {act.btnText}
                    </a>
                  ) : (
                    <Link
                      href={act.href}
                      className={`inline-block border text-[11px] uppercase tracking-widest font-semibold py-2 px-6 rounded-md transition-all duration-300 cursor-pointer ${act.style}`}
                    >
                      {act.btnText}
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
