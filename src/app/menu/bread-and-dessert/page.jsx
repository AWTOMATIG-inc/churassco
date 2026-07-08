import homeBanner from "@/assets/banners/home-banner.jpg";
import saladRoti from "@/assets/home/salad-roti.webp";
import desserts from "@/assets/menu/desserts.webp";
import Hero from "@/components/Hero";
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
  title: "Bread & Dessert Menu | Churrasco Restaurant",
  description: "Explore our selection of freshly baked breads and sweet desserts. From red velvet cupcakes and tiramisu to traditional butter naan and rumali roti.",
  path: "/menu/bread-and-dessert",
});

export default function BreadAndDessert() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://churrascobd.com/menu/bread-and-dessert/#menu",
    "name": "Bread & Dessert Menu",
    "description": "Churrasco's oven-fresh breads and sweet desserts.",
    "hasMenuItem": [
      { "@type": "MenuItem", "name": "Red Velvet Cup Cake" },
      { "@type": "MenuItem", "name": "Lemon Tart" },
      { "@type": "MenuItem", "name": "Chocolate Fudge Cake" },
      { "@type": "MenuItem", "name": "Tiramisu Cup" },
      { "@type": "MenuItem", "name": "Brownie" },
      { "@type": "MenuItem", "name": "Butter Naan" },
      { "@type": "MenuItem", "name": "Rumali Roti" }
    ]
  };

  const sweetItems = [
    { name: "Red Velvet Cup Cake", price: "৳ 160", desc: "Fluffy red velvet sponge cake topped with luxurious cream cheese frosting." },
    { name: "Lemon Tart", price: "৳ 180", desc: "Crispy buttery pastry shell filled with zesty lemon curd and fresh berry." },
    { name: "Chocolate Fudge Cake", price: "৳ 220", desc: "Decadent double layer moist chocolate cake glazed in dark fudge frosting." },
    { name: "Tiramisu Cup", price: "৳ 240", desc: "Ladyfingers dipped in espresso, layered with whipped sweet mascarpone cream and cocoa dust." },
    { name: "Warm Brownie", price: "৳ 190", desc: "Dense, chewy chocolate brownie loaded with walnuts, served hot." },
  ];

  const breadItems = [
    { name: "Butter Naan", price: "৳ 80", desc: "Tandoor clay-oven baked flatbread brushed with sweet melted butter." },
    { name: "Rumali Roti", price: "৳ 60", desc: "Super thin, hand-stretched soft wheat flatbread baked on iron dome tawah." },
  ];

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco bread and dessert banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Oven & Patisserie Selection
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            BREAD & DESSERT
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            From oven-fresh flatbreads to sweet indulgent desserts
          </p>
        </div>
      </Hero>

      <Breadcrumbs />

      {/* Desserts Section */}
      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Sweet Indulgences
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {sweetItems.map((item, idx) => (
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
                  src={desserts}
                  fill
                  alt="Assorted sweet lemon tarts and double chocolate fudge brownies"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breads Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={saladRoti}
                  fill
                  alt="Flat flatbread roti stacked together"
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
                Oven-Fresh Breads
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {breadItems.map((item, idx) => (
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

      {/* Pagination Arrows */}
      <div className="flex items-center gap-8 justify-center py-16">
        <Link
          href="/menu/salad-and-kebab"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <LeftArrow className="size-4" />
        </Link>
        <Link
          href="/menu/bread-and-dessert"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 hidden"
        >
          <RightArrow className="size-4" />
        </Link>
      </div>
    </main>
  );
}
