import defaultImage from "@/assets/cards/resturant-inside.jpg";
import Image from "next/image";

export default function EventCard({
  type,
  title = "COCKTAILS NIGHT",
  date = "Friday, 21 Nov",
  time = "Reservations 12Pm To 1.30Pm",
  image,
}) {
  const displayImage = image || defaultImage;

  return (
    <div className="group cursor-pointer bg-[#100303]/80 border border-golden/15 hover:border-golden/45 rounded-2xl p-4 shadow-luxury hover:shadow-glow transition-all duration-500 flex flex-col h-full">
      {/* Zoom Container */}
      <div className={`relative overflow-hidden w-full h-[220px] ${
        type === "curve" ? "rounded-tl-[30%] rounded-br-[30%]" : ""
      } ${
        type === "curve-left" ? "rounded-tr-[30%] rounded-bl-[30%]" : "rounded-xl"
      }`}>
        <Image
          src={displayImage}
          alt={`Cozy atmosphere during ${title} at Churrasco Restaurant`}
          fill
          sizes="(max-w-768px) 100vw, 33vw"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303]/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
      </div>

      {/* Content Metadata */}
      <div className="text-center mt-6 flex-grow flex flex-col justify-between pb-2">
        <div className="space-y-2">
          <span className="text-golden uppercase tracking-[0.3em] text-[9px] font-bold block">
            Special Event
          </span>
          <h4 className="text-xl sm:text-2xl font-monthoers uppercase tracking-wider text-white group-hover:text-orange transition-colors duration-300">
            {title}
          </h4>
        </div>
        
        <div className="mt-6 pt-4 border-t border-white/5 space-y-1">
          <h5 className="text-orange text-sm font-semibold tracking-widest uppercase">
            {date}
          </h5>
          <p className="text-gray-400 text-xs tracking-wider">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}
