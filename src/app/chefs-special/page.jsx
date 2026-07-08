import SpecialsHero from "@/components/chefs-special/SpecialsHero";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const SpecialsPhilosophy = dynamic(() => import("@/components/chefs-special/SpecialsPhilosophy"), { ssr: true });
const FeaturedDishes = dynamic(() => import("@/components/chefs-special/FeaturedDishes"), { ssr: true });
const SeasonalCollection = dynamic(() => import("@/components/chefs-special/SeasonalCollection"), { ssr: true });
const IngredientsStory = dynamic(() => import("@/components/chefs-special/IngredientsStory"), { ssr: true });
const InteractiveMenu = dynamic(() => import("@/components/chefs-special/InteractiveMenu"), { ssr: true });
const ChefRecommendation = dynamic(() => import("@/components/chefs-special/ChefRecommendation"), { ssr: true });
const PairingSuggestions = dynamic(() => import("@/components/chefs-special/PairingSuggestions"), { ssr: true });
const SpecialsTestimonials = dynamic(() => import("@/components/chefs-special/SpecialsTestimonials"), { ssr: true });
const SpecialsCTA = dynamic(() => import("@/components/chefs-special/SpecialsCTA"), { ssr: true });

export const metadata = constructMetadata({
  title: "Chef's Specials & Signature Platters | Churrasco Restaurant",
  description: "Experience the ultimate Brazilian rodizio barbecue. Explore our Chef's Specials: hand-cut prime meats seasoned with coarse sea salt and grilled over open flame.",
  path: "/chefs-special",
});

export default async function ChefsSpecial() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    "@id": "https://churrascobd.com/chefs-special/#menuitem",
    "name": "Chef's Special Platter",
    "description": "Tender cuts of premium flame-grilled Brazilian meat, marinated with coarse salt and sliced at your table. Served with signature sides and house-made sauces.",
    "offers": {
      "@type": "Offer",
      "priceRange": "$$"
    }
  };

  return (
    <main className="bg-body overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Redesigned Premium Chef's Specials Page Structure */}
      <SpecialsHero />
      <SpecialsPhilosophy />
      <FeaturedDishes />
      <SeasonalCollection />
      <IngredientsStory />
      <InteractiveMenu />
      <ChefRecommendation />
      <PairingSuggestions />
      <SpecialsTestimonials />
      <SpecialsCTA />
    </main>
  );
}
