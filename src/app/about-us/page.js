import AboutHero from "@/components/about/AboutHero";
import AboutClientSections from "@/components/about/AboutClientSections";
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
      <AboutClientSections />
    </main>
  );
}
