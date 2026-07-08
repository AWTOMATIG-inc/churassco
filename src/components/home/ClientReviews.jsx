"use client";
import serviceImage from "@/assets/home/paper-craft.webp";
import Image from "next/image";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const servicesApi = [
  {
    id: 1,
    title: "THEY SAY",
    client: "Sajid Rahman",
    description:
      "The beef skewers were absolutely outstanding. Perfectly tender, seasoned with coarse salt, and sliced right at our table. Will definitely come back for more!",
    image: serviceImage,
  },
  {
    id: 2,
    title: "THEY SAY",
    client: "Farzana Islam",
    description:
      "An amazing dining experience. The flame-grilled chicken was juicy and flavorful, and the service was top-notch. Truly authentic Brazilian barbecue.",
    image: serviceImage,
  },
];
export default function ClientReviews() {
  return (
    <section className="py-20 bg-[#100303]/10 relative z-[2]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <span className="text-golden uppercase tracking-[0.25em] text-xs font-semibold block mb-4">
            Guest Testimonials
          </span>
          <h3 className="font-monthoers text-3xl md:text-4xl text-orange tracking-wider uppercase">
            What They Say
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
        </div>

        <Swiper
          spaceBetween={30}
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
          modules={[Autoplay, Pagination]}
          className="luxury-slider-swiper"
        >
          {servicesApi?.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col md:flex-row bg-[#1a0505]/75 border border-golden/20 rounded-3xl p-6 sm:p-10 lg:p-14 gap-8 lg:gap-14 shadow-luxury items-center">
                
                {/* Left Side: Avatar Frame with Rotated Label */}
                <div className="relative flex-shrink-0 border-2 border-golden/40 p-2 bg-black/40 rounded-2xl shadow-glow w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[260px] lg:h-[260px] overflow-hidden flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={`Customer testimonial portrait - ${item.client}`}
                    width={240}
                    height={240}
                    className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 hover:bg-transparent transition-all duration-300 pointer-events-none" />
                </div>

                {/* Right Side: Editorial Quote */}
                <div className="flex-1 flex flex-col justify-center space-y-4 md:space-y-6 text-center md:text-left">
                  {/* Huge Decorative Quote Icon */}
                  <span className="text-golden font-serif text-6xl lg:text-7xl leading-none select-none opacity-40 block h-6 md:text-left text-center">
                    “
                  </span>
                  
                  <p className="text-gray-200 text-base sm:text-lg lg:text-xl leading-relaxed italic font-light pt-2">
                    {item.description}
                  </p>
                  
                  <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-center gap-2">
                    <span className="text-orange font-monthoers tracking-widest text-sm uppercase">/</span>
                    <h5 className="text-white font-monthoers tracking-widest text-sm uppercase font-semibold">
                      {item.client}
                    </h5>
                    <span className="text-xs text-gray-500 uppercase tracking-wider hidden md:inline">• Verified Patron</span>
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
