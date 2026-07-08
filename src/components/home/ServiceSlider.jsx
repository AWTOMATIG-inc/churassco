"use client";

import serviceImage from "@/assets/home/meat-slider.webp";
import Image from "next/image";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import TransparentButton from "../TransparentButton";

const servicesApi = [
  {
    id: 1,
    title: "CHEF'S SPECIAL",
    description:
      "A feast crafted for true food lovers. Our Chef’s Special Platter brings together aromatic Chickpea Rice, rich Chicken Kebab Karai, slow-cooked Lahori Beef, and smoky Tengri Kebab, served with fresh salad and soft Rumali Ruti for the perfect balance of flavor and tradition.",
    image: serviceImage,
  },
  {
    id: 2,
    title: "OUR FOOD PHILOSOPHY",
    description:
      "At Churrasco, we believe dining is an experience of connection. We honor the time-tested South American tradition of rodízio—grilling hand-carved, salt-cured meats to juicy perfection over natural embers, and serving them with heartfelt Bangladeshi hospitality.",
    image: serviceImage,
  },
];

export default function ServiceSlider() {
  return (
    <section className="py-24 lg:py-36 bg-[#100303]/40 relative z-[2] border-t border-white/5">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-orange/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="container">
        <Swiper
          spaceBetween={40}
          slidesPerView={1}
          loop={true}
          autoHeight={false}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination]}
          className="luxury-slider-swiper"
        >
          {servicesApi?.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 bg-[#1a0505]/80 border border-golden/20 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-luxury items-center">
                
                {/* Left Text Block */}
                <div className="flex-1 flex flex-col justify-center space-y-6 lg:space-y-8 w-full text-center lg:text-left">
                  <span className="text-golden text-xs uppercase tracking-[0.35em] font-semibold block">
                    House Specialities
                  </span>
                  
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-monthoers text-orange tracking-wider uppercase leading-none">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-light font-helvetica">
                    {item.description}
                  </p>
                  
                  <div className="pt-4 flex justify-center lg:justify-start">
                    <TransparentButton
                      name="Explore More"
                      className="border-2 border-orange hover:bg-orange hover:text-black transition-colors duration-300 text-xs px-8 py-3 uppercase tracking-widest font-semibold"
                    />
                  </div>
                </div>

                {/* Right Image Frame */}
                <div className="flex-1 w-full max-w-[500px] relative group mt-8 lg:mt-0">
                  {/* Decorative corner highlights */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-orange/45 rounded-tl-lg pointer-events-none" />
                  <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-orange/45 rounded-br-lg pointer-events-none" />
                  
                  <div className="border border-golden/25 p-2 bg-black/40 rounded-2xl shadow-glow overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={500}
                      height={450}
                      className="w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[420px] object-cover rounded-xl transition-transform duration-700 group-hover:scale-103"
                    />
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
