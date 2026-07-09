"use client";
import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";

const SpecialsPhilosophy = dynamic(() => import("@/components/chefs-special/SpecialsPhilosophy"), { ssr: false });
const FeaturedDishes = dynamic(() => import("@/components/chefs-special/FeaturedDishes"), { ssr: false });
const SeasonalCollection = dynamic(() => import("@/components/chefs-special/SeasonalCollection"), { ssr: false });
const IngredientsStory = dynamic(() => import("@/components/chefs-special/IngredientsStory"), { ssr: false });
const InteractiveMenu = dynamic(() => import("@/components/chefs-special/InteractiveMenu"), { ssr: false });
const ChefRecommendation = dynamic(() => import("@/components/chefs-special/ChefRecommendation"), { ssr: false });
const PairingSuggestions = dynamic(() => import("@/components/chefs-special/PairingSuggestions"), { ssr: false });
const SpecialsTestimonials = dynamic(() => import("@/components/chefs-special/SpecialsTestimonials"), { ssr: false });
const SpecialsCTA = dynamic(() => import("@/components/chefs-special/SpecialsCTA"), { ssr: false });

/**
 * Client-side rendering container for below-the-fold chef's specials page components.
 * Loads dynamic segments on viewport intersection.
 */
export default function SpecialsClientSections() {
  return (
    <>
      <LazySection placeholderHeight="400px">
        <SpecialsPhilosophy />
      </LazySection>
      <LazySection placeholderHeight="600px">
        <FeaturedDishes />
      </LazySection>
      <LazySection placeholderHeight="500px">
        <SeasonalCollection />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <IngredientsStory />
      </LazySection>
      <LazySection placeholderHeight="600px">
        <InteractiveMenu />
      </LazySection>
      <LazySection placeholderHeight="500px">
        <ChefRecommendation />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <PairingSuggestions />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <SpecialsTestimonials />
      </LazySection>
      <LazySection placeholderHeight="300px">
        <SpecialsCTA />
      </LazySection>
    </>
  );
}
