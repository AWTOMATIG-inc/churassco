import homeBanner from "@/assets/banners/home-banner.jpg";
import Hero from "@/components/Hero";
import HeroCTA from "@/components/home/HeroCTA";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const Memories = dynamic(() => import("@/components/home/Memories"), { ssr: true });
const SponsorSlide = dynamic(() => import("@/components/home/SponsorSlide"), { ssr: true });
const UpComingEvents = dynamic(() => import("@/components/home/UpComingEvents"), { ssr: true });
const VideoBanner = dynamic(() => import("@/components/home/VideoBanner"), { ssr: true });
const ServiceSlider = dynamic(() => import("@/components/home/ServiceSlider"), { ssr: true });
const BusinessLayout = dynamic(() => import("@/components/home/BusinessLayout"), { ssr: true });
const BookTable = dynamic(() => import("@/components/home/BookTable"), { ssr: true });
const ClientReviews = dynamic(() => import("@/components/home/ClientReviews"), { ssr: true });
const AudioPlayer = dynamic(() => import("@/components/home/AudioPlayer"), { ssr: true });

export const metadata = constructMetadata({
  title: "Churrasco Restaurant | Authentic Brazilian Flame-Grilled Barbecue",
  description: "Experience the rich flavor of authentic Brazilian flame-grilled barbecue at Churrasco in Khilgaon, Dhaka. Succulent meats carved at your table with premium sides.",
  path: "/",
});

export default function Home() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://churrascobd.com/#organization",
    "name": "Churrasco Restaurant",
    "url": "https://churrascobd.com",
    "logo": "https://churrascobd.com/images/churrasco-og.png",
    "sameAs": [
      "https://www.facebook.com/churrascobd",
      "https://www.instagram.com/churrascobd"
    ]
  };

  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://churrascobd.com/#website",
    "name": "Churrasco Restaurant",
    "url": "https://churrascobd.com"
  };

  const restSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://churrascobd.com/#restaurant",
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
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "23.7506925",
      "longitude": "90.4226843"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "10:00",
        "closes": "01:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday", "Sunday"],
        "opens": "10:00",
        "closes": "02:00"
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restSchema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco authentic Brazilian flame-grilled rodizio banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs md:text-sm font-semibold mb-4 block animate-pulse-slow">
            Authentic Brazilian Steakhouse
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl lg:text-8xl uppercase tracking-[0.15em] leading-none text-white drop-shadow-2xl">
            GOOD TIME<br /><span className="text-orange mt-2 block">GREAT TASTE</span>
          </h1>
          <div className="w-16 h-[1.5px] bg-golden/50 my-6 md:my-8"></div>
          <p className="text-gray-200 text-xs md:text-sm uppercase tracking-[0.2em] max-w-xl mx-auto mb-8 hidden md:block">
            Flame-Grilled Rodízio • Sliced Tableside • Premium Cuts
          </p>
          <div className="mt-2">
            <HeroCTA />
          </div>
        </div>
      </Hero>
      <section className="bg-body relative">
        <Memories />
        <SponsorSlide />
        <div className="hidden md:block w-[1px] h-full bg-white/20 absolute z-[1] left-[35%] top-[0%] overflow-hidden">
          <div className="relative h-full">
            <span className="w-[1px] h-20 inline-block rounded-10 bg-white/60 z-10 absolute animate-move"></span>
          </div>
        </div>
        <div className="hidden md:block w-[1px] h-full bg-white/20 absolute z-[1] right-[35%] top-[0%] overflow-hidden">
          <div className="relative h-full">
            <span className="w-[1px] h-20 inline-block rounded-10 bg-white/60 z-10 absolute animate-move2"></span>
          </div>
        </div>
      </section>
      <section className="bg-body">
        <UpComingEvents />
        <VideoBanner />
      </section>
      <section className="bg-body">
        <ServiceSlider />
        <BusinessLayout />
      </section>
      <section className="bg-body">
        <BookTable />
        <ClientReviews />
      </section>
      <AudioPlayer />
    </main>
  );
}
