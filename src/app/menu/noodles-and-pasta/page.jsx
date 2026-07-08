import homeBanner from "@/assets/banners/home-banner.jpg";
import chickenPasta from "@/assets/menu/chicken-pasta.webp";
import noodles from "@/assets/menu/noodles.webp";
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
  title: "Noodles & Pasta Menu | Churrasco Restaurant",
  description: "Taste our delicious noodles and pasta selection at Churrasco. From rich chicken alfredo pasta and beef penne to garlic sesame chow mein.",
  path: "/menu/noodles-and-pasta",
});

export default function page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://churrascobd.com/menu/noodles-and-pasta/#menu",
    "name": "Noodles & Pasta Menu",
    "description": "Churrasco's selection of savory noodles and gourmet pasta dishes.",
    "hasMenuItem": [
      { "@type": "MenuItem", "name": "Alfredo Pasta" },
      { "@type": "MenuItem", "name": "Pollo Penne" },
      { "@type": "MenuItem", "name": "Beef Penne" },
      { "@type": "MenuItem", "name": "Churrasco Chow Mein" },
      { "@type": "MenuItem", "name": "Garlic Sesame Chow Mein" }
    ]
  };

  const pastaItems = [
    { name: "Alfredo Pasta", price: "৳ 480", desc: "Rich butter, garlic, and parmesan cream sauce tossed with penne and parsley." },
    { name: "Pollo Penne", price: "৳ 520", desc: "Sliced flame-grilled chicken breast tossed with penne in a robust tomato herb marinara." },
    { name: "Beef Penne", price: "৳ 580", desc: "Slow-braised tender beef strips simmered in garlic, mushrooms, and rich brown gravy." },
  ];

  const noodleItems = [
    { name: "Churrasco Chow Mein", price: "৳ 450", desc: "Wok-tossed noodles with shredded flame-kissed chicken, crunchy cabbage, and sweet carrots." },
    { name: "Garlic Sesame Chow Mein", price: "৳ 420", desc: "Stir-fried noodles infused with toasted sesame oil, roasted garlic oil, and spring onions." },
  ];

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco noodles and pasta menu banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Handcrafted Grids
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            NOODLES & PASTA
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            Hearty bowls of noodles and pasta, Churrasco style
          </p>
        </div>
      </Hero>

      <Breadcrumbs />

      {/* Pasta Section */}
      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Gourmet Pasta
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {pastaItems.map((item, idx) => (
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
                  src={chickenPasta}
                  fill
                  alt="Creamy chicken alfredo penne pasta topped with parsley"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Noodles Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={noodles}
                  fill
                  alt="Churrasco signature chow mein noodles stir-fried with fresh vegetables"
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
                Stir-Fried Noodles
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {noodleItems.map((item, idx) => (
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
          href="/menu/beverages"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <LeftArrow className="size-4" />
        </Link>
        <Link
          href="/menu/fish-and-platters"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <RightArrow className="size-4" />
        </Link>
      </div>
    </main>
  );
}
