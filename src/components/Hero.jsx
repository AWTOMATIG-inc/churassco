import Image from "next/image";

export default function Hero({ children, banner, className = "", altText }) {
  return (
    <section className={`relative w-full h-[60vh] md:h-[80vh] lg:h-[90vh] overflow-hidden ${className}`}>
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={banner}
          alt={altText || "Churrasco Restaurant Luxury Presentation"}
          priority={true}
          fill
          sizes="100vw"
          className="object-cover w-full h-full transform scale-105 transition-transform duration-10000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-black/40 to-black/60 z-10" />
      </div>

      {/* Content Frame */}
      <div className="relative h-full z-20 flex items-center justify-center text-white text-center container px-6">
        <div className="w-full max-w-4xl mx-auto transform translate-y-4 md:translate-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {children}
        </div>
      </div>
    </section>
  );
}
