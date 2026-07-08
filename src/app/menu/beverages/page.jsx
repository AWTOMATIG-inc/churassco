import homeBanner from "@/assets/banners/home-banner.jpg";
import coldTea from "@/assets/menu/cold-tea.webp";
import hotTea from "@/assets/menu/milk-tea.webp";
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
  title: "Beverages Menu | Hot & Cold Drinks | Churrasco Restaurant",
  description: "Browse our selection of hot and cold beverages at Churrasco. From refreshing lassi and mango milkshakes to rich hot chocolate and coffee.",
  path: "/menu/beverages",
});

export default function Beverages() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://churrascobd.com/menu/beverages/#menu",
    "name": "Beverages Menu",
    "description": "Churrasco's selection of hot and cold beverages to complement your flame-grilled meal.",
    "hasMenuItem": [
      { "@type": "MenuItem", "name": "Lassi" },
      { "@type": "MenuItem", "name": "Coconut Shake" },
      { "@type": "MenuItem", "name": "Molten Chocolate" },
      { "@type": "MenuItem", "name": "Oreo Shake" },
      { "@type": "MenuItem", "name": "Vanilla Milkshake" },
      { "@type": "MenuItem", "name": "Strawberry Shake" },
      { "@type": "MenuItem", "name": "Mango Milkshake" },
      { "@type": "MenuItem", "name": "Chocolate Milkshake" },
      { "@type": "MenuItem", "name": "Cold Coffee" },
      { "@type": "MenuItem", "name": "Iced Tea" },
      { "@type": "MenuItem", "name": "Hot Chocolate" },
      { "@type": "MenuItem", "name": "Hot Coffee" }
    ]
  };

  const coldDrinks = [
    { name: "Lassi", price: "৳ 280", desc: "Traditional yogurt blend flavored with sweet rosewater and cardamom." },
    { name: "Coconut Shake", price: "৳ 320", desc: "Creamy blend of fresh coconut flesh, local sweet milk, and vanilla ice cream." },
    { name: "Molten Chocolate", price: "৳ 380", desc: "Decadent melted rich Belgian chocolate blended with chilled cream." },
    { name: "Oreo Shake", price: "৳ 320", desc: "Vanilla milk blend blended with real Oreo cookies and chocolate drizzle." },
    { name: "Classic Shakes", price: "৳ 290", desc: "Your choice of rich Vanilla, fresh Strawberry, or Mango milkshakes." },
    { name: "Cold Coffee", price: "৳ 300", desc: "Double shot espresso chilled over ice and whipped with whole milk." },
    { name: "Iced Tea", price: "৳ 180", desc: "Brewed black tea infusion chilled with lemon juice and wild honey." },
  ];

  const hotDrinks = [
    { name: "Hot Chocolate", price: "৳ 290", desc: "Velvety steamed milk with pure dark cocoa, topped with roasted marshmallow fluff." },
    { name: "Hot Coffee", price: "৳ 220", desc: "Freshly brewed house roast from high-altitude single origin coffee beans." },
  ];

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco beverages menu banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Premium Bar Selection
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            BEVERAGES
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            The perfect sip to complement every Churrasco bite
          </p>
        </div>
      </Hero>
      
      <Breadcrumbs />

      {/* Cold Section */}
      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Cold Drinks & Shakes
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {coldDrinks.map((item, idx) => (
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
                  src={coldTea}
                  fill
                  alt="Refreshing iced tea with mint leaf garnish"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={hotTea}
                  fill
                  alt="Hot steamed cocoa with milk foam swirls"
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
                Warm Comforts
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {hotDrinks.map((item, idx) => (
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
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 hidden"
        >
          <LeftArrow className="size-4" />
        </Link>
        <Link
          href="/menu/noodles-and-pasta"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <RightArrow className="size-4" />
        </Link>
      </div>
    </main>
  );
}
