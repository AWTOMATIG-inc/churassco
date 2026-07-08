"use client";

import EventCard from "../EventCard";
import chickenRice from "@/assets/cards/chicken-rice.webp";
import curry from "@/assets/cards/curry.jpg";
import { motion } from "framer-motion";

export default function UpComingEvents() {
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
    <section className="bg-[#100303]/75 relative z-[2] py-24 lg:py-36 border-t border-white/5">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-orange/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container">
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-28">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Exclusive Gatherings
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            UPCOMING EVENTS
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-6"></div>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light font-helvetica">
            Join us for special live music events, culinary showcases, and exclusive themed nights at Churrasco. 
            Book your tables early to reserve your spot and enjoy great food with family and friends.
          </p>
        </div>

        {/* Responsive Events Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 xl:gap-16"
        >
          <motion.div variants={itemVariants}>
            <EventCard 
              type="curve" 
              title="cocktails night" 
              date="Friday, 21 Nov" 
              time="Reservations 12Pm To 1.30Pm" 
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <EventCard 
              title="brazilian carnival" 
              date="Saturday, 12 Dec" 
              time="All Day Event" 
              image={chickenRice}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <EventCard 
              type="curve-left" 
              title="chef's tasting menu" 
              date="Sunday, 25 Dec" 
              time="Dinner Sessions Only" 
              image={curry}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
