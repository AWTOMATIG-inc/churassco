"use client";

import { useEffect, useState, useRef } from "react";
import { useInView, motion } from "framer-motion";

function Counter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const numericPart = value.replace(/[^0-9]/g, "");
    const end = parseInt(numericPart, 10);
    if (isNaN(end)) {
      setCount(value);
      return;
    }
    let start = 0;
    const totalFrames = 60 * duration;
    let frame = 0;
    
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // easeOutExpo progress curve
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(end * easeProgress);
      setCount(current);
      
      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  const suffix = value.replace(/[0-9]/g, "");

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    value: "7+",
    title: "Years of Excellence",
    subtitle: "CULINARY PATIENCE",
  },
  {
    value: "15+",
    title: "Signature Cuts",
    subtitle: "GAÚCHO TRADITIONS",
  },
  {
    value: "85k+",
    title: "Guests Welcomed",
    subtitle: "IMMERSIVE HOSTING",
  },
  {
    value: "100%",
    title: "Flame-Grilled Sincerity",
    subtitle: "RAW EXPERIENCE",
  },
];

export default function TrustStats() {
  return (
    <section className="py-16 md:py-24 bg-[#100303] border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center divide-y lg:divide-y-0 lg:divide-x divide-golden/15">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`flex flex-col items-center justify-center p-4 ${
                idx >= 2 ? "pt-8 lg:pt-4" : "pt-4"
              }`}
            >
              {/* Stat Value */}
              <h3 className="font-monthoers text-5xl sm:text-6xl lg:text-7xl text-orange tracking-wider select-none leading-none mb-4">
                <Counter value={stat.value} />
              </h3>

              {/* Title & Tag */}
              <span className="text-golden uppercase tracking-[0.2em] text-[9px] font-semibold block mb-1">
                {stat.subtitle}
              </span>
              <h4 className="text-white font-helvetica font-light text-xs sm:text-sm uppercase tracking-widest">
                {stat.title}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
