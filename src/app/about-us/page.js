import Breadcrumbs from "@/components/Breadcrumbs";
import AboutHero from "@/components/about/AboutHero";
import BrandStory from "@/components/about/BrandStory";
import Philosophy from "@/components/about/Philosophy";
import SignatureExperience from "@/components/about/SignatureExperience";
import ChefStory from "@/components/about/ChefStory";
import Timeline from "@/components/about/Timeline";
import CoreValues from "@/components/about/CoreValues";
import TrustStats from "@/components/about/TrustStats";
import VisualStorytelling from "@/components/about/VisualStorytelling";
import GuestTestimonials from "@/components/about/GuestTestimonials";
import Awards from "@/components/about/Awards";
import Sustainability from "@/components/about/Sustainability";
import AboutCTA from "@/components/about/AboutCTA";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "About Us | Churrasco Restaurant",
  description: "Learn about the goals, history, and food philosophy of Churrasco, Khilgaon's authentic Brazilian flame-grilled steakhouse.",
  path: "/about-us",
});

export default function AboutUs() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://churrascobd.com/about-us/#webpage",
    "url": "https://churrascobd.com/about-us",
    "name": "About Us | Churrasco Restaurant",
    "description": "Learn about the goals, history, and food philosophy of Churrasco, Khilgaon's authentic Brazilian flame-grilled steakhouse.",
    "mainEntity": {
      "@type": "Restaurant",
      "name": "Churrasco Restaurant",
      "image": "https://churrascobd.com/images/churrasco-og.png",
      "url": "https://churrascobd.com"
    }
  };

  return (
    <main className="bg-body overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutHero />
      <BrandStory />
      <Philosophy />
      <SignatureExperience />
      <ChefStory />
      <Timeline />
      <CoreValues />
      <TrustStats />
      <GuestTestimonials />
      <Awards />
      <Sustainability />
      <AboutCTA />
    </main>
  );
}

