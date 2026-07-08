import homeBanner from "@/assets/banners/home-banner.jpg";
import BookTableForm from "@/components/bookTable/BookTable";
import Hero from "@/components/Hero";
import Image from "next/image";
import { constructMetadata } from "@/lib/metadata";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = constructMetadata({
  title: "Book a Table | Churrasco Restaurant",
  description: "Reserve your table at Churrasco in Khilgaon, Dhaka. Gather with friends and family to experience authentic Brazilian barbecued meat and premium platters.",
  path: "/book-table",
});

export default function BookTable() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://churrascobd.com/book-table/#restaurant",
    "name": "Churrasco Restaurant",
    "image": "https://churrascobd.com/images/churrasco-og.png",
    "url": "https://churrascobd.com",
    "telephone": "01855-557586",
    "priceRange": "$$",
    "servesCuisine": "Brazilian barbecue, Steakhouse, Platters, Kebabs",
    "acceptsReservations": "true",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "566/C Khilgaon Taltola",
      "addressLocality": "Dhaka",
      "postalCode": "1219",
      "addressCountry": "BD"
    }
  };

  return (
    <main className="bg-[#100303]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero banner={homeBanner} altText="Churrasco restaurant booking banner">
        <div className="flex flex-col items-center">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Exclusivity & Comfort
          </span>
          <h1 className="font-monthoers text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider text-white">
            RESERVE A TABLE
          </h1>
          <div className="w-12 h-[1.5px] bg-golden/50 my-5"></div>
          <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-lg">
            Experience rods of succulent flame-grilled meats carved at your table
          </p>
        </div>
      </Hero>
      
      <Breadcrumbs />
      
      <BookTableForm />

      <section className="py-20 lg:py-32 bg-[#180505]/20 border-t border-golden/10">
        <div className="container">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
            <span className="text-golden uppercase tracking-[0.25em] text-xs font-semibold block mb-4">
              Map & Direction
            </span>
            <h3 className="font-monthoers text-3xl md:text-4xl text-orange tracking-wider uppercase">
              HOW TO FIND US
            </h3>
            <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          </div>

          {/* Map Frame with Luxury Outline */}
          <div className="border border-golden/30 p-2.5 bg-black/40 rounded-3xl shadow-luxury overflow-hidden w-full mb-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2582.288264695983!2d90.42268436949385!3d23.750692520605444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9001a1cefef%3A0x7eeb50d0082618e2!2sChurrasco!5e0!3m2!1sen!2sbd!4v1758627955465!5m2!1sen!2sbd"
              width="600"
              height="450"
              allowFullScreen=""
              className="border-0 w-full h-[350px] sm:h-[450px] lg:h-[600px] rounded-2xl"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Information & Portrait Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center pb-12">
            <div className="space-y-10 text-center md:text-left">
              <div>
                <h4 className="text-xs uppercase tracking-[0.25em] text-golden font-semibold mb-2">Location Address</h4>
                <p className="font-monthoers text-xl sm:text-2xl text-white leading-relaxed">
                  566/C Khilgaon Taltola,<br />Dhaka 1219, Bangladesh
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <h5 className="text-xs uppercase tracking-[0.25em] text-golden font-semibold mb-2">Business Hours</h5>
                <p className="font-monthoers text-lg sm:text-xl text-white leading-loose">
                  Mon – Thu: 10:00 AM – 01:00 AM<br />
                  Fri – Sun: 10:00 AM – 02:00 AM
                </p>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="border border-golden/30 p-2 bg-black/40 rounded-[2.5rem] shadow-luxury max-w-[360px] w-full">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/churassco-location.webp"
                    fill
                    alt="Cozy atmosphere inside Churrasco location"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Direction Button */}
          <div className="flex justify-center pt-8">
            <a
              href="https://maps.app.goo.gl/wK7nruuR4a2rZg4y7"
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-border-golden bg-black/60 px-10 py-4 text-xs uppercase tracking-widest text-golden font-bold rounded-lg hover:shadow-glow transition-all duration-300 cursor-pointer"
            >
              Get Directions on Map
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
