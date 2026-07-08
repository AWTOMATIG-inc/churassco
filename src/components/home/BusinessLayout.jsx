"use client";

import chickenRice from "@/assets/cards/chicken-rice.webp";
import menuList from "@/assets/cards/menu-list.webp";
import Image from "next/image";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import TransparentButton from "../TransparentButton";

const businessApi = [
  {
    id: 1,
    title: "FLAME-GRILLED SELECTIONS",
    description:
      "Experience the authentic heritage of Brazilian barbecue. Our premium cuts of beef, lamb, and chicken are seasoned with coarse sea salt and slow-grilled over open natural wood embers.",
    images: [menuList, chickenRice, menuList],
  },
  {
    id: 2,
    title: "TABLESIDE RODÍZIO SERVICE",
    description:
      "Dine in traditional style with tableside service. Our master passadores carve succulent skewers of hot, flame-kissed meats directly onto your plate, cooked exactly to your liking.",
    images: [chickenRice, menuList, chickenRice],
  },
  {
    id: 3,
    title: "GOURMET SIDES & COLD BAR",
    description:
      "Perfectly complement your main selections with our handcrafted side dishes. From fresh, zesty salads and warm rumali flatbreads to rich, seasoned rice bowls and house sauces.",
    images: [chickenRice, menuList, chickenRice],
  },
  {
    id: 4,
    title: "PRIVATE DINING & EVENTS",
    description:
      "Celebrate your special moments in style. We offer sophisticated private spaces and customizable menu options for corporate gatherings, banquets, and intimate family dinners.",
    images: [menuList, chickenRice, menuList],
  },
];

export default function BusinessLayout() {
  return (
    <section className="py-24 lg:py-36 bg-[#1a0505]/40 relative z-[2] border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-golden/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-28">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Culinary Craftsmanship
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase leading-tight">
            ELEVATING THE ART OF<br />
            <span className="text-white mt-2 block">BRAZILIAN BARBECUE</span>
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-6"></div>
        </div>

        {/* Elegant Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {businessApi?.map((businessItem) => (
            <div
              className="group border border-golden/15 hover:border-golden/45 cursor-pointer relative overflow-hidden transition-all duration-500 rounded-3xl bg-[#100303]/80 shadow-luxury hover:shadow-glow flex flex-col"
              key={businessItem.id}
            >
              {/* Swiper Image Container */}
              <div className="relative overflow-hidden w-full h-[380px] xl:h-[460px] z-10">
                <Swiper
                  spaceBetween={0}
                  slidesPerView={1}
                  loop={true}
                  autoHeight={false}
                  pagination={{
                    clickable: true,
                  }}
                  autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                  }}
                  modules={[Pagination, Autoplay]}
                  className="h-full w-full"
                >
                  {businessItem.images?.map((item, index) => (
                    <SwiperSlide key={index} className="h-full">
                      <div className="w-full h-full relative overflow-hidden">
                        <Image
                          src={item}
                          alt="Churrasco beautifully crafted menu layout visual presentation"
                          fill
                          sizes="(max-w-1024px) 100vw, 50vw"
                          className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-103"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Bottom Glass Panel (Expanded on hover) */}
              <div className="absolute bottom-0 left-0 z-20 w-full bg-gradient-to-t from-black via-black/95 to-black/35 backdrop-blur-md border-t border-white/10 p-6 md:p-8 flex flex-col justify-end text-white transition-all duration-500 h-[45%] group-hover:h-[60%]">
                <h4 className="text-xl md:text-2xl font-monthoers text-orange tracking-wide uppercase transition-colors duration-300 group-hover:text-golden">
                  {businessItem.title}
                </h4>
                
                <p className="mt-3 text-xs md:text-sm text-gray-300 leading-relaxed font-light font-helvetica overflow-hidden line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  {businessItem.description}
                </p>
                
                <div className="w-fit mt-4 opacity-0 transform translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <TransparentButton
                    className="border-2 !border-golden hover:!bg-golden hover:!text-black !text-white transition-colors duration-300 text-xs py-2 px-6 uppercase tracking-widest font-semibold"
                    name="Discover Selection"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
