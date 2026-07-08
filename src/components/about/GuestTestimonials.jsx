"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import paperCraft from "@/assets/home/paper-craft.webp";

const REVIEWS = [
  {
    id: 1,
    client: "Sajid Rahman",
    quote: "The beef skewers were absolutely outstanding. Perfectly tender, seasoned with coarse salt, and carved right at our table. The rodizio service makes it a true culinary theatre.",
    role: "Verified Patron",
    avatar: paperCraft,
  },
  {
    id: 2,
    client: "Farzana Islam",
    quote: "An amazing dining experience. The flame-grilled chicken was juicy and flavorful, and the service was top-notch. Truly authentic Brazilian barbecue in Dhaka.",
    role: "Verified Patron",
    avatar: paperCraft,
  },
  {
    id: 3,
    client: "Arman Chowdhury",
    quote: "The attention to detail here is breathtaking. From the open live-fire pit grill to the passadors' table interactions, every moment felt curated and luxurious.",
    role: "Verified Patron",
    avatar: paperCraft,
  },
];

export default function GuestTestimonials() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a0505]/40 border-t border-b border-golden/10 relative z-[2]">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Guest Testimonials
          </span>
          <h2 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Voices of the Fire
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Read what our patrons say about their immersive dining journeys at Churrasco.
          </p>
        </div>

        {/* Carousel */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination]}
          className="luxury-slider-swiper max-w-4xl mx-auto"
        >
          {REVIEWS.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col md:flex-row bg-[#100303]/85 border border-golden/25 rounded-3xl p-8 sm:p-12 gap-8 items-center shadow-luxury">
                
                {/* Avatar frame */}
                <div className="relative flex-shrink-0 border border-golden/30 p-1.5 bg-black/40 rounded-full w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] overflow-hidden flex items-center justify-center">
                  <Image
                    src={item.avatar}
                    alt={`Customer testimonial avatar - ${item.client}`}
                    width={140}
                    height={140}
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Editorial Quote */}
                <div className="flex-1 flex flex-col justify-center space-y-4 text-center md:text-left">
                  {/* Huge Decorative Quote Icon */}
                  <span className="text-golden font-serif text-6xl leading-none select-none opacity-20 block h-4 text-center md:text-left">
                    “
                  </span>
                  
                  <p className="text-gray-200 text-base sm:text-lg leading-relaxed italic font-light font-helvetica pt-2">
                    {item.quote}
                  </p>
                  
                  <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-center gap-2 justify-center md:justify-start">
                    <span className="text-orange font-monthoers tracking-widest text-sm uppercase">/</span>
                    <h5 className="text-white font-monthoers tracking-widest text-sm uppercase font-semibold">
                      {item.client}
                    </h5>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block md:inline">• {item.role}</span>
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
