"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import chickenBotiKebab from "@/assets/menu/chicken-boti-kebab.webp";
import chickenSalad from "@/assets/menu/chicken-salad.webp";
import donerKebab from "@/assets/menu/doner-kebab.webp";
import friedStuff from "@/assets/menu/fried-stuff.webp";
import coldTea from "@/assets/menu/cold-tea.webp";
import milkTea from "@/assets/menu/milk-tea.webp";
import chickenPasta from "@/assets/menu/chicken-pasta.webp";
import fishWithRice from "@/assets/menu/fish-with-rice.webp";

const MENU_CATEGORIES = [
  { id: "all", label: "Full Collection" },
  { id: "grilled", label: "Flame-Grilled" },
  { id: "starters", label: "Starters & Salads" },
  { id: "sides", label: "Sides & Specialties" },
  { id: "drinks", label: "Refreshments" },
];

const DISHES = [
  {
    id: 1,
    name: "Chicken Boti Kebab",
    category: "grilled",
    price: "৳ 350",
    desc: "Smoky boneless chicken thigh chunks marinated in yogurt, raw mustard, and hot local spices, slow-grilled over charcoal.",
    ingredients: ["Boneless Chicken Thigh", "Greek Yogurt", "Mustard Oil", "Aromatic Spices"],
    spicy: "Medium",
    dietary: "Gluten-Free",
    image: chickenBotiKebab,
    pairing: "Cold Lemon Tea",
  },
  {
    id: 2,
    name: "Beef Bihari Kebab",
    category: "grilled",
    price: "৳ 490",
    desc: "Thin slices of tender beef marinated in raw papaya, mustard oil, and spices, flame-grilled on skewers until melt-in-your-mouth soft.",
    ingredients: ["Prime Sliced Beef", "Raw Papaya Paste", "Mustard Oil", "Bihari Spice Blend"],
    spicy: "High",
    dietary: "Gluten-Free",
    image: fishWithRice, // using available assets in project to avoid dead links
    pairing: "Cold Brewed Iced Tea",
  },
  {
    id: 3,
    name: "Cashew Nut Salad",
    category: "starters",
    price: "৳ 420",
    desc: "Crunchy toasted cashew nuts, chicken strips, red peppers, and spring onions tossed in sweet chili dressing.",
    ingredients: ["Toasted Cashews", "Grilled Chicken Strips", "Bell Peppers", "Sweet Chili Glaze"],
    spicy: "Mild",
    dietary: "Dairy-Free",
    image: chickenSalad,
    pairing: "Lime Mint Infusion",
  },
  {
    id: 4,
    name: "Cashew Chicken Pasta",
    category: "sides",
    price: "৳ 390",
    desc: "Penne pasta tossed in creamy garlic white sauce with seasoned chicken pieces and oven-roasted cashew nuts.",
    ingredients: ["Penne Pasta", "Garlic White Sauce", "Roast Chicken", "Cashew Crunch"],
    spicy: "None",
    dietary: "Halal",
    image: chickenPasta,
    pairing: "Sweetened Milk Tea",
  },
  {
    id: 5,
    name: "Traditional Chicken Doner",
    category: "sides",
    price: "৳ 290",
    desc: "Shaved spit-roasted seasoned chicken wrapped in soft flatbread with garlic toum, french fries, and pickled cucumbers.",
    ingredients: ["Spit-Roast Chicken", "Toum Garlic Sauce", "Pickles", "Toasted Flatbread"],
    spicy: "Mild",
    dietary: "Halal",
    image: donerKebab,
    pairing: "Chilled Fruit Brew",
  },
  {
    id: 6,
    name: "Lemon Chili Wings",
    category: "starters",
    price: "৳ 340",
    desc: "Crispy chicken wings tossed in a spicy, zesty hand-pressed lemon glaze and fresh bird's eye chilies.",
    ingredients: ["Chicken Wings", "Lemon Glaze", "Chili Flakes", "Fresh Parsley"],
    spicy: "High",
    dietary: "Dairy-Free",
    image: friedStuff,
    pairing: "Iced Lime Tea",
  },
  {
    id: 7,
    name: "Craft Cold Tea",
    category: "drinks",
    price: "৳ 180",
    desc: "House-brewed premium tea leaves chilled and shaken with a splash of fresh lemon juice and fresh mint leaves.",
    ingredients: ["Darjeeling Tea Leaves", "Fresh Lemon Juice", "Garden Mint", "Pure Cane Sugar"],
    spicy: "None",
    dietary: "Vegan / Gluten-Free",
    image: coldTea,
    pairing: "Chicken Boti Kebab",
  },
  {
    id: 8,
    name: "Creamy Milk Tea",
    category: "drinks",
    price: "৳ 120",
    desc: "Slow-simmered black tea leaves finished with caramelized rich milk and cardamoms for a smooth, sweet dessert note.",
    ingredients: ["Assam Black Tea", "Condensed Milk", "Green Cardamom", "Caramel Sugar"],
    spicy: "None",
    dietary: "Vegetarian",
    image: milkTea,
    pairing: "Lemon Chili Wings",
  },
];

export default function InteractiveMenu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredDishes =
    activeCategory === "all"
      ? DISHES
      : DISHES.filter((d) => d.category === activeCategory);

  return (
    <section className="py-20 lg:py-32 bg-[#100303] relative overflow-hidden z-[2]">
      {/* Background Ornaments */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-orange/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-golden/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Interactive Tasting
          </span>
          <h3 className="font-monthoers text-3xl md:text-5xl text-orange tracking-wider uppercase">
            Browse The Signature Menu
          </h3>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-300 font-light text-sm max-w-xl mx-auto">
            Select a category to filter our signature wood-fired items, fresh gourmet starters, and house-crafted beverages. Click any card to explore its tasting details.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 sm:mb-16">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-golden text-brown shadow-md"
                  : "bg-[#1a0505] text-gray-400 border border-golden/25 hover:text-white hover:border-golden"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedDish(dish)}
                className="group relative bg-[#1a0505]/75 border border-golden/20 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:border-golden/50 hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-monthoers text-base text-white tracking-wide uppercase group-hover:text-orange transition-colors duration-300">
                        {dish.name}
                      </h4>
                      <span className="text-golden font-monthoers text-sm font-semibold shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs font-light line-clamp-2 leading-relaxed">
                      {dish.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500 font-medium">
                    <span className="uppercase tracking-widest text-golden/70">
                      {dish.dietary}
                    </span>
                    <span>
                      Spice: {dish.spicy}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Modal Dialog */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#100303] border-2 border-golden rounded-3xl w-full max-w-2xl overflow-hidden shadow-luxury relative flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-30 bg-black/60 border border-white/10 hover:border-golden hover:text-orange text-white rounded-full p-2 cursor-pointer transition-colors duration-300"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Left: Image */}
              <div className="relative w-full md:w-[45%] h-56 md:h-auto min-h-[220px]">
                <Image
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#100303] via-transparent to-transparent z-10" />
              </div>

              {/* Modal Right: Details */}
              <div className="p-6 md:p-8 flex-1 space-y-5">
                <div className="space-y-1">
                  <span className="text-golden uppercase tracking-widest text-[9px] font-semibold">
                    {selectedDish.category === "grilled" ? "Flame-Grilled Specialty" : selectedDish.category === "starters" ? "Gourmet Starter" : selectedDish.category === "sides" ? "House Special Side" : "Craft Beverage"}
                  </span>
                  <h4 className="font-monthoers text-2xl text-orange tracking-wide uppercase">
                    {selectedDish.name}
                  </h4>
                  <div className="text-xl text-white font-monthoers">{selectedDish.price}</div>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                  {selectedDish.desc}
                </p>

                {/* Recipe Ingredients list */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-golden uppercase tracking-wider block font-semibold">
                    Core Ingredients
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDish.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className="bg-[#1a0505] border border-golden/25 text-gray-300 text-[10px] px-2.5 py-1 rounded"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Wine/Beverage suggestions */}
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/5 text-[11px]">
                  <div>
                    <span className="text-golden uppercase tracking-widest block font-semibold">
                      Dietary Class
                    </span>
                    <span className="text-gray-400 mt-1 block font-light">{selectedDish.dietary}</span>
                  </div>
                  <div>
                    <span className="text-golden uppercase tracking-widest block font-semibold">
                      Suggested Pairing
                    </span>
                    <span className="text-gray-400 mt-1 block font-light">{selectedDish.pairing}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
