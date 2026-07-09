"use client";
import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";

const BrandStory = dynamic(() => import("@/components/about/BrandStory"), { ssr: false });
const Philosophy = dynamic(() => import("@/components/about/Philosophy"), { ssr: false });
const SignatureExperience = dynamic(() => import("@/components/about/SignatureExperience"), { ssr: false });
const ChefStory = dynamic(() => import("@/components/about/ChefStory"), { ssr: false });
const Timeline = dynamic(() => import("@/components/about/Timeline"), { ssr: false });
const CoreValues = dynamic(() => import("@/components/about/CoreValues"), { ssr: false });
const TrustStats = dynamic(() => import("@/components/about/TrustStats"), { ssr: false });
const GuestTestimonials = dynamic(() => import("@/components/about/GuestTestimonials"), { ssr: false });
const Awards = dynamic(() => import("@/components/about/Awards"), { ssr: false });
const Sustainability = dynamic(() => import("@/components/about/Sustainability"), { ssr: false });
const AboutCTA = dynamic(() => import("@/components/about/AboutCTA"), { ssr: false });

/**
 * Client-side rendering container for below-the-fold about page components.
 * Loads dynamic segments on viewport intersection.
 */
export default function AboutClientSections() {
  return (
    <>
      <LazySection placeholderHeight="400px">
        <BrandStory />
      </LazySection>
      <LazySection placeholderHeight="300px">
        <Philosophy />
      </LazySection>
      <LazySection placeholderHeight="500px">
        <SignatureExperience />
      </LazySection>
      <LazySection placeholderHeight="500px">
        <ChefStory />
      </LazySection>
      <LazySection placeholderHeight="600px">
        <Timeline />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <CoreValues />
      </LazySection>
      <LazySection placeholderHeight="200px">
        <TrustStats />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <GuestTestimonials />
      </LazySection>
      <LazySection placeholderHeight="300px">
        <Awards />
      </LazySection>
      <LazySection placeholderHeight="400px">
        <Sustainability />
      </LazySection>
      <LazySection placeholderHeight="300px">
        <AboutCTA />
      </LazySection>
    </>
  );
}
