import AboutHero from "@/components/about/AboutHero";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const BrandStory = dynamic(() => import("@/components/about/BrandStory"), { ssr: true });
const Philosophy = dynamic(() => import("@/components/about/Philosophy"), { ssr: true });
const SignatureExperience = dynamic(() => import("@/components/about/SignatureExperience"), { ssr: true });
const ChefStory = dynamic(() => import("@/components/about/ChefStory"), { ssr: true });
const Timeline = dynamic(() => import("@/components/about/Timeline"), { ssr: true });
const CoreValues = dynamic(() => import("@/components/about/CoreValues"), { ssr: true });
const TrustStats = dynamic(() => import("@/components/about/TrustStats"), { ssr: true });
const GuestTestimonials = dynamic(() => import("@/components/about/GuestTestimonials"), { ssr: true });
const Awards = dynamic(() => import("@/components/about/Awards"), { ssr: true });
const Sustainability = dynamic(() => import("@/components/about/Sustainability"), { ssr: true });
const AboutCTA = dynamic(() => import("@/components/about/AboutCTA"), { ssr: true });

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

