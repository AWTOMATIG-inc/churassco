import homeBanner from "@/assets/banners/home-banner.jpg";
import chickenBotiKebab from "@/assets/menu/chicken-boti-kebab.webp";
import chickenSalad from "@/assets/menu/chicken-salad.webp";
import donerKebab from "@/assets/menu/doner-kebab.webp";
import friedStuff from "@/assets/menu/fried-stuff.webp";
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
  title: "Salad & Kebab Menu | Churrasco Restaurant",
  description: "Browse our salad and kebab menu. From crisp cashew nut salads to aromatic chicken boti, kandahari, afghani, reshmi, and beef bihari kebabs.",
  path: "/menu/salad-and-kebab",
});

function SaladAndKabab() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://churrascobd.com/menu/salad-and-kebab/#menu",
    "name": "Salad & Kebab Menu",
    "description": "Churrasco's selection of fresh salads and flame-grilled kebabs.",
    "hasMenuItem": [
      { "@type": "MenuItem", "name": "Soup of the day" },
      { "@type": "MenuItem", "name": "Grilled Chicken Salad" },
      { "@type": "MenuItem", "name": "Cashew Nut Salad" },
      { "@type": "MenuItem", "name": "Fried Koel" },
      { "@type": "MenuItem", "name": "Chicken Tenderloin" },
      { "@type": "MenuItem", "name": "Lemon Chili Wings" },
      { "@type": "MenuItem", "name": "Buffalo Wings" },
      { "@type": "MenuItem", "name": "Cream Cheddar Wings" },
      { "@type": "MenuItem", "name": "French Fries" },
      { "@type": "MenuItem", "name": "Chicken Boti Kebab" },
      { "@type": "MenuItem", "name": "Chicken Reshmi Kebab" },
      { "@type": "MenuItem", "name": "Chicken Kandahari Kebab" },
      { "@type": "MenuItem", "name": "Chicken Afghani Kebab" },
      { "@type": "MenuItem", "name": "Beef Adana Kebab" },
      { "@type": "MenuItem", "name": "Beef Bihari Kebab" },
      { "@type": "MenuItem", "name": "Chicken Doner" },
      { "@type": "MenuItem", "name": "Beef Doner" }
    ]
  };

  const soupItems = [
    { name: "Soup of the day", price: "৳ 220", desc: "A warm, slow-simmered savory bowl prepared fresh daily with seasonal vegetables and herbed broth." },
  ];

  const saladItems = [
    { name: "Grilled Chicken Salad", price: "৳ 380", desc: "Crisp garden lettuce tossed with cherry tomatoes, cucumbers, olives, and topped with sliced grilled chicken breast." },
    { name: "Cashew Nut Salad", price: "৳ 420", desc: "Crunchy toasted cashew nuts, chicken strips, red peppers, and onions tossed in sweet chili dressing." },
  ];

  const friedItems = [
    { name: "Fried Koel", price: "৳ 260", desc: "Crispy seasoned whole quail deep-fried with local spices." },
    { name: "Chicken Tenderloin", price: "৳ 320", desc: "Battered golden fried chicken breast strips served with sweet honey mustard dip." },
    { name: "Special Wings", price: "৳ 340", desc: "Your choice of zesty Lemon Chili, spicy glazed Buffalo, or Creamy Cheddar fried wings." },
    { name: "French Fries", price: "৳ 160", desc: "Crispy skin-on french fries seasoned with coarse sea salt." },
  ];

  const kebabItems = [
    { name: "Chicken Boti Kebab", price: "৳ 350", desc: "Smoky boneless chicken thigh chunks marinated in yogurt, raw mustard, and hot local spices." },
    { name: "Chicken Reshmi Kebab", price: "৳ 380", desc: "Soft grilled boneless chicken marinated in fresh cream, cashew paste, and white pepper." },
    { name: "Afghani & Kandahari Boti", price: "৳ 390", desc: "Charcoal-grilled kebabs basted with black pepper, coriander seeds, or roasted pomegranate seeds." },
    { name: "Beef Adana Kebab", price: "৳ 450", desc: "Minced beef seasoned with Turkish red peppers, garlic, and slow-grilled on flat iron skewers." },
    { name: "Beef Bihari Kebab", price: "৳ 490", desc: "Thin slices of tender beef marinated in raw papaya, mustard oil, and spices, flame-grilled on skewers." },
  ];

  const donerItems = [
    { name: "Chicken Doner", price: "৳ 290", desc: "Shaved spit-roasted seasoned chicken wrapped in soft flatbread with garlic toum and pickles." },
    { name: "Beef Doner", price: "৳ 350", desc: "Sliced spit-roasted beef wrapped in warm pita bread with red onions, tomatoes, and tahini sauce." },
  ];

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco salad and kebab menu banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Fresh & Ember Selection
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            SALAD & KEBAB
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            From crisp, refreshing salads to smoky, tender kebabs
          </p>
        </div>
      </Hero>

      <Breadcrumbs />

      {/* Soup Section */}
      <section className="py-16 md:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Warm Starters
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {soupItems.map((item, idx) => (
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
                  src="/images/menu/products/cheese.jpg"
                  fill
                  alt="Warm savory soup of the day served in ceramic bowl"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salad Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={chickenSalad}
                  fill
                  alt="Fresh chicken and garden greens salad"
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
                Gourmet Salads
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {saladItems.map((item, idx) => (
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

      {/* Fried Stuff Section */}
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Menu Items List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-10 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl md:text-3xl text-orange tracking-widest uppercase">
                Crispy Sides & Wings
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>

            <div className="space-y-6 max-w-2xl">
              {friedItems.map((item, idx) => (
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
                  src={friedStuff}
                  fill
                  alt="French fries and crispy golden chicken fingers"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kebab & Doner Sections */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#180505]/20">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={chickenBotiKebab}
                  fill
                  alt="Smoky skewered chicken boti kebab fresh off charcoal grill"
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
                  Flame-Grilled Kebabs
                </h2>
                <OrangeRectSkewIcon className="size-4" />
              </div>
              <div className="space-y-6 max-w-2xl">
                {kebabItems.map((item, idx) => (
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
                  Istanbul Doner Wraps
                </h2>
                <OrangeRectSkewIcon className="size-4" />
              </div>
              <div className="space-y-6 max-w-2xl">
                {donerItems.map((item, idx) => (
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

      {/* Styled Doner Image Overlay Section */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#100303]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <OrangeRectSkewIcon className="size-4" />
              <h2 className="font-monthoers text-2xl text-orange tracking-widest uppercase">
                Traditional Carvings
              </h2>
              <OrangeRectSkewIcon className="size-4" />
            </div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light text-center lg:text-left">
              Layers of savory flavor wrapped to perfection. Our premium chicken and beef doner kebabs bring the authentic taste of spice-roasted spit meats straight to your plate, finished in toasted Turkish wraps with signature sauce drips.
            </p>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border border-golden/30 p-2 bg-black/40 rounded-full shadow-luxury w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={donerKebab}
                  fill
                  alt="Juicy spit-roast beef doner kebab wraps"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pagination Arrows */}
      <div className="flex items-center gap-8 justify-center py-16">
        <Link
          href="/menu/fish-and-platters"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <LeftArrow className="size-4" />
        </Link>
        <Link
          href="/menu/bread-and-dessert"
          className="border border-golden/30 hover:border-golden hover:bg-white/5 text-golden rounded-full p-3 transition-colors duration-300 flex items-center justify-center"
        >
          <RightArrow className="size-4" />
        </Link>
      </div>
    </main>
  );
}

export default SaladAndKabab;
