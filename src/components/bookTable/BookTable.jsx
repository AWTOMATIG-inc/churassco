"use client";
import useBookTableForm from "@/hooks/useBookTableForm";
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
  } = useBookTableForm("book_table_page");

  return (
    <div className="bg-[#100303] py-20 lg:py-28 relative overflow-hidden">
      {/* Background ambient gold glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-golden/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container relative z-[2]">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Exclusive Dining
          </span>
          <h2 className="font-monthoers text-4xl sm:text-5xl md:text-6xl text-orange tracking-wider uppercase">
            Reserve A Table
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Please fill in the details below to request your table. For special dining arrangements or groups larger than 10, please contact our concierge directly.
          </p>
        </div>

        {/* Postcard Form Container */}
        <div className="max-w-3xl mx-auto bg-[#1a0505]/60 border border-golden/25 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-luxury backdrop-blur-md">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
              
              {/* Guests Selector */}
              <div className="flex flex-col space-y-3">
                <label className="text-golden text-xs uppercase tracking-[0.2em] font-semibold">
                  Party Size
                </label>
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
                    className="w-full bg-black/40 border border-golden/20 rounded-xl py-3.5 px-4 text-white focus-outline-premium cursor-pointer appearance-none text-sm"
                  >
                    <option className="bg-[#1a0505] text-white" value="1">1 Guest</option>
                    <option className="bg-[#1a0505] text-white" value="2">2 Guests</option>
                    <option className="bg-[#1a0505] text-white" value="3">3 Guests</option>
                    <option className="bg-[#1a0505] text-white" value="4">4 Guests</option>
                    <option className="bg-[#1a0505] text-white" value="custom">Custom Count</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-golden text-xs">
                    ▼
                  </div>
                </div>

                <input
                  placeholder="Number of guests"
                  value={customGuests}
                  onChange={(e) => setCustomGuests(e.target.value)}
                  aria-label="Number of custom guests"
                  className={`w-full bg-black/40 border border-golden/20 rounded-xl py-3.5 px-4 text-white focus-outline-premium text-sm placeholder:text-gray-500 ${
                    isCustom ? "block" : "hidden"
                  }`}
                />
              </div>

              {/* Date Picker */}
              <div className="flex flex-col space-y-3">
                <label className="text-golden text-xs uppercase tracking-[0.2em] font-semibold">
                  Preferred Date
                </label>
                <DatePicker 
                  value={selectedDate} 
                  onChange={setSelectedDate} 
                  className="w-full bg-black/40 border border-golden/20 rounded-xl py-3.5 px-4 text-white focus-outline-premium text-sm placeholder:text-gray-500" 
                />
              </div>

              {/* Time Selector */}
              <div className="flex flex-col space-y-3">
                <label className="text-golden text-xs uppercase tracking-[0.2em] font-semibold">
                  Dining Time
                </label>
                <div className="relative">
                  <select
                    onChange={(e) => setTime(e.target.value)}
                    aria-label="Select booking time"
                    className="w-full bg-black/40 border border-golden/20 rounded-xl py-3.5 px-4 text-white focus-outline-premium cursor-pointer appearance-none text-sm"
                  >
                    <option className="bg-[#1a0505] text-white" value="11:00am">11:00 AM</option>
                    <option className="bg-[#1a0505] text-white" value="12:00pm">12:00 PM</option>
                    <option className="bg-[#1a0505] text-white" value="01:00pm">01:00 PM</option>
                    <option className="bg-[#1a0505] text-white" value="02:00pm">02:00 PM</option>
                    <option className="bg-[#1a0505] text-white" value="03:00pm">03:00 PM</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-golden text-xs">
                    ▼
                  </div>
                </div>
              </div>

            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <TransparentButton
                name="Request Table Reservation"
                className="w-full sm:w-auto border-2 border-orange hover:bg-orange hover:text-black transition-colors duration-300 py-4 px-10 text-xs uppercase tracking-widest font-bold"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
