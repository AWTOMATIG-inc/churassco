"use client";

import { motion } from "framer-motion";

const MILESTONES = [
  {
    year: "2018",
    title: "THE SPARK OF INSPIRATION",
    desc: "Our founders embarked on a culinary pilgrimage through Rio Grande do Sul, falling in love with the passion, community, and flavors of gaúcho-style fire pit roasting.",
  },
  {
    year: "2019",
    title: "THE DEBUT IN DHAKA",
    desc: "Churrasco opened its doors in Khilgaon, becoming Dhaka's very first authentic Brazilian steakhouse, introducing table-side carving and rodizio dining to the city.",
  },
  {
    year: "2021",
    title: "CULINARY RECOGNITION",
    desc: "Recognized as the 'Best Premium Steakhouse' by local food guilds, establishing Churrasco as the trusted authority for flame-grilled meat craftsmanship.",
  },
  {
    year: "2024",
    title: "THE NEXT ERA OF LIVE-FIRE",
    desc: "Expanded our space with custom state-of-the-art open grills and introduced premium imported USDA prime cuts to elevate the dining experience to a luxury level.",
  },
];

export default function Timeline() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative z-[2] overflow-hidden">
      {/* Background highlight */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Our Journey
          </span>
          <h2 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Milestones of Excellence
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            The narrative of how a campfire spark in the South American plains grew to define premium dining in Dhaka.
          </p>
        </div>

        {/* Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Central Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-golden/60 via-golden/20 to-transparent transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-20">
            {MILESTONES.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 w-3.5 h-3.5 bg-golden border-2 border-[#100303] rounded-full transform -translate-x-1/2 z-10 shadow-glow" />

                  {/* Content Box */}
                  <div
                    className={`w-full md:w-[45%] pl-10 md:pl-0 ${
                      isEven ? "md:text-right md:pr-10" : "md:text-left md:pl-10"
                    }`}
                  >
                    {/* Year Marker */}
                    <span className="text-3xl lg:text-4xl font-monthoers text-orange tracking-widest block mb-2">
                      {milestone.year}
                    </span>
                    
                    {/* Details Card */}
                    <div className="bg-[#1a0505]/50 border border-golden/10 rounded-2xl p-6 hover:border-golden/30 hover:bg-[#1a0505]/75 shadow-lg transition-all duration-300">
                      <h4 className="font-monthoers text-white uppercase text-base tracking-widest mb-3">
                        {milestone.title}
                      </h4>
                      <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
