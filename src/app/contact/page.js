import homeBanner from "@/assets/banners/home-banner.jpg";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactContent from "@/components/contact/ContactContent";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Contact Us | Churrasco Restaurant",
  description: "Get in touch with Churrasco, Dhaka's authentic Brazilian steakhouse. Find branch addresses, opening hours, directions, and send concierge inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://churrascobd.com/contact/#webpage",
    "url": "https://churrascobd.com/contact",
    "name": "Contact Us | Churrasco Restaurant",
    "description": "Get in touch with Churrasco, Dhaka's authentic Brazilian steakhouse. Find branch addresses, opening hours, directions, and send concierge inquiries.",
    "mainEntity": {
      "@type": "Restaurant",
      "name": "Churrasco Restaurant",
      "image": "https://churrascobd.com/images/churrasco-og.png",
      "url": "https://churrascobd.com",
      "telephone": "01855-557586",
      "priceRange": "$$",
      "servesCuisine": "Brazilian barbecue, Steakhouse, Platters, Kebabs",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "566/C Khilgaon Taltola",
        "addressLocality": "Dhaka",
        "postalCode": "1219",
        "addressCountry": "BD"
      }
    }
  };

  return (
    <main className="bg-[#100303] overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      {/* 1. Premium Hero Section */}
      <Hero banner={homeBanner} altText="Churrasco premium dining room hospitality backdrop">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Exquisite Hospitality
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            GET IN TOUCH
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg mx-auto">
            connect with our concierge desk or explore our locations
          </p>
        </div>
      </Hero>
      {/* Client-side coordinate content */}
      <ContactContent />
    </main>
  );
}
