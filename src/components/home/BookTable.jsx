"use client";

import insideResturaunt from "@/assets/home/inside-resturaunt.webp";
import useBookTableForm from "@/hooks/useBookTableForm";
import Image from "next/image";
import DatePicker from "../DatePicker";
import TransparentButton from "../TransparentButton";

export default function BookTable() {
  const {
    selectedDate,
    setSelectedDate,
    isCustom,
    setIsCustom,
    guests,
    setGuests,
    customGuests,
    setCustomGuests,
    time,
    setTime,
    handleSubmit,
  } = useBookTableForm("home_section");

  return (
    <section className="py-24 lg:py-36 bg-[#100303]/40 relative z-[2] border-t border-white/5">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-orange/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container">
        {/* Reservation Card Container */}
        <div className="bg-[#1a0505]/90 border border-golden/25 rounded-3xl p-8 sm:p-12 lg:p-16 xl:p-20 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative">
          
          {/* Decorative Corner Lines */}
          <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-golden/20 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-golden/20 pointer-events-none" />

          {/* Form Side */}
          <div className="lg:col-span-6 space-y-8">
            <div className="text-center lg:text-left space-y-2">
              <span className="text-golden text-xs uppercase tracking-[0.35em] font-semibold block">
                Online Reservation
              </span>
              <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase leading-none">
                Reserve a Table
              </h3>
              <p className="text-gray-400 text-xs italic pt-1 block">
                * Reservations are highly recommended for dinner sessions.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 pt-4">
              {/* Custom guest count input */}
              <input
                placeholder="Enter number of people"
                value={customGuests}
                onChange={(e) => setCustomGuests(e.target.value)}
                aria-label="Number of custom guests"
                className={`w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-golden/30 text-white placeholder-gray-500 focus:border-golden focus:ring-0 py-3 px-1 transition-colors duration-300 text-sm ${
                  isCustom ? "block" : "hidden"
                }`}
              />

              {/* Guest selection dropdown */}
              <div className={`relative ${isCustom ? "hidden" : "block"}`}>
                <select
                  onChange={(e) => {
                    if (e.target.value === "custom") {
                      setIsCustom(true);
                    } else {
                      setIsCustom(false);
                      setGuests(e.target.value);
                    }
                  }}
                  aria-label="Number of guests"
                  className="w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-golden/30 text-white focus:border-golden focus:ring-0 py-3 px-1 transition-colors duration-300 text-sm cursor-pointer appearance-none"
                >
                  <option className="bg-[#1a0505] text-white" value="1">1 Person</option>
                  <option className="bg-[#1a0505] text-white" value="2">2 People</option>
                  <option className="bg-[#1a0505] text-white" value="3">3 People</option>
                  <option className="bg-[#1a0505] text-white" value="4">4 People</option>
                  <option className="bg-[#1a0505] text-white" value="custom">Custom</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-1 flex items-center text-golden/60 text-xs">
                  ▼
                </div>
              </div>

              {/* Date picker element */}
              <div className="relative">
                <DatePicker 
                  value={selectedDate} 
                  onChange={setSelectedDate} 
                  className="w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-golden/30 text-white focus:border-golden focus:ring-0 py-3 px-1 transition-colors duration-300 text-sm" 
                />
              </div>

              {/* Time select dropdown */}
              <div className="relative">
                <select
                  onChange={(e) => setTime(e.target.value)}
                  aria-label="Select booking time"
                  className="w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-golden/30 text-white focus:border-golden focus:ring-0 py-3 px-1 transition-colors duration-300 text-sm cursor-pointer appearance-none"
                >
                  <option className="bg-[#1a0505] text-white" value="11:00am">11:00 am</option>
                  <option className="bg-[#1a0505] text-white" value="12:00pm">12:00 pm</option>
                  <option className="bg-[#1a0505] text-white" value="01:00pm">01:00 pm</option>
                  <option className="bg-[#1a0505] text-white" value="02:00pm">02:00 pm</option>
                  <option className="bg-[#1a0505] text-white" value="03:00pm">03:00 pm</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-1 flex items-center text-golden/60 text-xs">
                  ▼
                </div>
              </div>

              <div className="pt-4 flex justify-center lg:justify-start">
                <TransparentButton 
                  name="Book reservation" 
                  className="w-full sm:w-auto border-2 border-orange hover:bg-orange hover:text-black transition-colors duration-300 py-3.5 px-10 text-xs uppercase tracking-widest font-semibold" 
                />
              </div>
            </form>
          </div>

          {/* Image Side */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            {/* Visual Double Golden Frame */}
            <div className="border border-golden/25 p-2 bg-[#1a0505]/60 rounded-3xl shadow-luxury max-w-[400px] w-full relative group overflow-hidden">
              {/* Decorative outline accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t border-l border-orange/45 rounded-tl-lg pointer-events-none" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b border-r border-orange/45 rounded-br-lg pointer-events-none" />

              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={insideResturaunt}
                  alt="Cozy candlelit table setting inside Churrasco restaurant"
                  fill
                  sizes="(max-w-768px) 100vw, 35vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-103"
                />
              </div>
            </div>
            {/* Rotated cursive badge */}
            <div className="absolute -bottom-6 right-2 sm:right-6 bg-[#100303] border border-golden/25 py-4 px-6 rounded-xl shadow-glow -rotate-3 hover:rotate-0 transition-transform duration-500 z-30">
              <h5 className="font-island text-3xl md:text-4xl text-orange text-center leading-tight lowercase">
                Private Dining &<br />Banquet Rooms
              </h5>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
