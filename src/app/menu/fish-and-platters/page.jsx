import homeBanner from "@/assets/banners/home-banner.jpg";
import chickenMomo from "@/assets/menu/chicken-momo.webp";
import chickenRice from "@/assets/menu/chicken-rice.webp";
import fishWithRice from "@/assets/menu/fish-with-rice.webp";
import fryWithCream from "@/assets/menu/fry-with-cream.webp";
import koraiKebab from "@/assets/menu/korai-kebab.webp";
import Hero from "@/components/Hero";
import StyledBorder from "@/components/StyledBorder";
import {
  LeftArrow,
  OrangeRectSkewIcon,
  RightArrow,
} from "@/components/SvgIcons";
import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = constructMetadata({
  title: "Fish & Platters Menu | Churrasco Restaurant",
  description: "Browse our ocean-fresh grills and hearty sharing platters at Churrasco. Featuring Sirloin Supreme, Imperial Tso, Mongolian Majesty, and BBQ Korai.",
  path: "/menu/fish-and-platters",
});

function FishAndPlatters() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://churrascobd.com/menu/fish-and-platters/#menu",
    "name": "Fish & Platters Menu",
    "description": "Churrasco's selection of premium fish dishes and sharing platters.",
    "hasMenuItem": [
      { "@type": "MenuItem", "name": "Sirloin Supreme" },
      { "@type": "MenuItem", "name": "Imperial Tso" },
      { "@type": "MenuItem", "name": "Mongolian Majesty" },
      { "@type": "MenuItem", "name": "Bihari Bliss" },
      { "@type": "MenuItem", "name": "Buffalo Rolls" },
      { "@type": "MenuItem", "name": "Chicken Momo" },
      { "@type": "MenuItem", "name": "Beef Momo" },
      { "@type": "MenuItem", "name": "Churrasco Fried Rice" },
      { "@type": "MenuItem", "name": "Thai Fried Chicken" },
      { "@type": "MenuItem", "name": "General Tso's Chicken" },
      { "@type": "MenuItem", "name": "Mongolian Beef" },
      { "@type": "MenuItem", "name": "Fish & Chips" },
      { "@type": "MenuItem", "name": "Grilled Dory" },
      { "@type": "MenuItem", "name": "BBQ Korai" },
      { "@type": "MenuItem", "name": "Grilled Chicken Bowl" },
      { "@type": "MenuItem", "name": "Kebab Bowl" },
      { "@type": "MenuItem", "name": "Chicken Kebab Karai" },
      { "@type": "MenuItem", "name": "Lahori Beef" }
    ]
  };

  const mainPlatters = [
    { name: "Sirloin Supreme", price: "৳ 950", desc: "Savory fried rice paired with sliced flame-grilled beef sirloin steak and crisp fries." },
    { name: "Imperial Tso", price: "৳ 850", desc: "Stir-fried rice served with charcoal chicken boti kebabs and sweet-glazed General Tso's chicken." },
    { name: "Mongolian Majesty", price: "৳ 920", desc: "Combination of garlic fried rice, wok-tossed Mongolian beef strips, and chicken boti kebabs." },
    { name: "Bihari Bliss", price: "৳ 880", desc: "Fried rice accompanied by sweet General Tso's chicken and spicy, melt-in-mouth beef Bihari kebabs." },
  ];

  const celestialFeast = [
    { name: "Buffalo Rolls (5 pcs)", price: "৳ 380", desc: "Crispy fried spring rolls filled with spicy shredded buffalo chicken and blue cheese dip." },
    { name: "Momo Dumplings (5 pcs)", price: "৳ 290", desc: "Your choice of steamed Chicken or seasoned Beef momo dumplings with hot dipping sauce." },
    { name: "Churrasco Fried Rice", price: "৳ 350", desc: "Aromatic Basmati rice wok-stirred with fresh local green greens, egg, and chicken strips." },
    { name: "Thai Fried Chicken (4 pcs)", price: "৳ 390", desc: "Deep-fried seasoned chicken wings basted in lemongrass, ginger, and garlic glaze." },
    { name: "General Tso's Chicken", price: "৳ 490", desc: "Crispy chicken chunks glazed in sweet, chili, and garlic reduction sauce." },
    { name: "Mongolian Beef", price: "৳ 590", desc: "Sautéed tender beef strips simmered in sweet brown soy sauce and fresh spring onions." },
  ];

  const fishGrills = [
    { name: "Fish & Chips", price: "৳ 550", desc: "Traditional golden beer-battered dory fish fillet served with fresh fries and tartar dip." },
    { name: "Grilled Dory", price: "৳ 590", desc: "Flame-grilled dory fillet glazed in lemon juice, garlic paste, and butter sauce." },
    { name: "BBQ Korai (600 gm)", price: "৳ 990", desc: "Whole fresh fish marinated in home spices and slow charcoal grilled with BBQ basting." },
  ];

  const meatBowls = [
    { name: "Grilled Chicken Bowl", price: "৳ 450", desc: "Sliced grilled chicken breast served over bed of seasoned rice and raw garden salad." },
    { name: "Kebab Bowl", price: "৳ 480", desc: "Charcoal chicken boti kebab served over Basmati rice with fresh coriander and house white sauce." },
  ];

  const curryItems = [
    { name: "Chicken Kebab Karai", price: "৳ 520", desc: "Flame-grilled chicken kebabs stir-fried with tomatoes, yogurt, ginger, and green chilies in wok." },
    { name: "Lahori Beef", price: "৳ 620", desc: "Traditional slow-simmered beef shank stew in spiced gravy from the Punjab region." },
  ];

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco fish and platters menu banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Ocean & Ember Selection
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            FISH & PLATTERS
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            From ocean-fresh grills to hearty sharing platters
          </p>
        </div>
      </Hero>

      <Breadcrumbs />

      {/* Main Platters Section */}
      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Sharing Platters
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {mainPlatters.map((item, idx) => (
                <div key={idx} className="group flex flex-col pb-4 border-b border-white/5 last:border-0">
                  <div className="flex justify-between items-baseline gap-4">
                    <span className="font-monthoers text-lg tracking-wider text-white group-hover:text-orange transition-colors duration-300">
                      {item.name}
                    </span>
                    <span className="h-[1px] flex-grow border-b border-dotted border-white/20"></span>
                    <span className="text-golden font-semibold font-monthoers">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={chickenRice}
                  fill
                  alt="Chicken and fried rice platter served with grilled beef and fries"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Celestial Feast Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={chickenMomo}
                  fill
                  alt="Steamed dumplings in round basket platter"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Menu Items List */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Celestial Specialties
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {celestialFeast.map((item, idx) => (
                <div key={idx} className="group flex flex-col pb-4 border-b border-white/5 last:border-0">
                  <div className="flex justify-between items-baseline gap-4">
                    <span className="font-monthoers text-lg tracking-wider text-white group-hover:text-orange transition-colors duration-300">
                      {item.name}
                    </span>
                    <span className="h-[1px] flex-grow border-b border-dotted border-white/20"></span>
                    <span className="text-golden font-semibold font-monthoers">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fish Section */}
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Ocean Catch Grills
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {fishGrills.map((item, idx) => (
                <div key={idx} className="group flex flex-col pb-4 border-b border-white/5 last:border-0">
                  <div className="flex justify-between items-baseline gap-4">
                    <span className="font-monthoers text-lg tracking-wider text-white group-hover:text-orange transition-colors duration-300">
                      {item.name}
                    </span>
                    <span className="h-[1px] flex-grow border-b border-dotted border-white/20"></span>
                    <span className="text-golden font-semibold font-monthoers">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={fishWithRice}
                  fill
                  alt="Ocean grilled dory fish fillet served with chips"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meat Bowls & Curries */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={fryWithCream}
                  fill
                  alt="Churrasco signature meat bowls served with basmati rice"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Menu Items */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
                <OrangeRectSkewIcon className="size-4" />
                <h2 className="font-monthoers text-2xl text-orange tracking-widest uppercase">
                  Gourmet Meat Bowls
                </h2>
                <OrangeRectSkewIcon className="size-4" />
              </div>
              <div className="space-y-6 max-w-2xl">
                {meatBowls.map((item, idx) => (
                  <div key={idx} className="group flex flex-col pb-4 border-b border-white/5 last:border-0">
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="font-monthoers text-lg tracking-wider text-white group-hover:text-orange transition-colors duration-300">
                        {item.name}
                      </span>
                      <span className="h-[1px] flex-grow border-b border-dotted border-white/20"></span>
                      <span className="text-golden font-semibold font-monthoers">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
                <OrangeRectSkewIcon className="size-4" />
                <h2 className="font-monthoers text-2xl text-orange tracking-widest uppercase">
                  Authentic Curries
                </h2>
                <OrangeRectSkewIcon className="size-4" />
              </div>
              <div className="space-y-6 max-w-2xl">
                {curryItems.map((item, idx) => (
                  <div key={idx} className="group flex flex-col pb-4 border-b border-white/5 last:border-0">
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="font-monthoers text-lg tracking-wider text-white group-hover:text-orange transition-colors duration-300">
                        {item.name}
                      </span>
                      <span className="h-[1px] flex-grow border-b border-dotted border-white/20"></span>
                      <span className="text-golden font-semibold font-monthoers">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pagination Arrows */}
      <div className="flex items-center gap-8 justify-center py-16">
        <Link
          href="/menu/noodles-and-pasta"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <LeftArrow className="size-4" />
        </Link>
        <Link
          href="/menu/salad-and-kebab"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <RightArrow className="size-4" />
        </Link>
      </div>
    </main>
  );
}

export default FishAndPlatters;
