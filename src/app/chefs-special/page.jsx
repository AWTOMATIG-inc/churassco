import SpecialsHero from "@/components/chefs-special/SpecialsHero";
import SpecialsPhilosophy from "@/components/chefs-special/SpecialsPhilosophy";
import FeaturedDishes from "@/components/chefs-special/FeaturedDishes";
import SeasonalCollection from "@/components/chefs-special/SeasonalCollection";
import IngredientsStory from "@/components/chefs-special/IngredientsStory";
import InteractiveMenu from "@/components/chefs-special/InteractiveMenu";
import ChefRecommendation from "@/components/chefs-special/ChefRecommendation";
import PairingSuggestions from "@/components/chefs-special/PairingSuggestions";
import SpecialsTestimonials from "@/components/chefs-special/SpecialsTestimonials";
import SpecialsCTA from "@/components/chefs-special/SpecialsCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { constructMetadata } from "@/lib/metadata";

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
