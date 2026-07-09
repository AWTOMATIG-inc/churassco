"use client";
import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";

const Memories = dynamic(() => import("@/components/home/Memories"), { ssr: false });
const SponsorSlide = dynamic(() => import("@/components/home/SponsorSlide"), { ssr: false });
const UpComingEvents = dynamic(() => import("@/components/home/UpComingEvents"), { ssr: false });
const VideoBanner = dynamic(() => import("@/components/home/VideoBanner"), { ssr: false });
const ServiceSlider = dynamic(() => import("@/components/home/ServiceSlider"), { ssr: false });
const BusinessLayout = dynamic(() => import("@/components/home/BusinessLayout"), { ssr: false });
const BookTable = dynamic(() => import("@/components/home/BookTable"), { ssr: false });
const ClientReviews = dynamic(() => import("@/components/home/ClientReviews"), { ssr: false });
const AudioPlayer = dynamic(() => import("@/components/home/AudioPlayer"), { ssr: false });

/**
 * Client-side rendering container for below-the-fold home page components.
 * Loads individual dynamic segments on intersection.
 */
export default function HomeClientSections() {
  return (
    <>
      <section className="bg-body relative">
        <LazySection placeholderHeight="400px">
          <Memories />
        </LazySection>
        <LazySection placeholderHeight="200px">
          <SponsorSlide />
        </LazySection>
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
        <LazySection placeholderHeight="500px">
          <UpComingEvents />
        </LazySection>
        <LazySection placeholderHeight="400px">
          <VideoBanner />
        </LazySection>
      </section>
      <section className="bg-body">
        <LazySection placeholderHeight="500px">
          <ServiceSlider />
        </LazySection>
        <LazySection placeholderHeight="800px">
          <BusinessLayout />
        </LazySection>
      </section>
      <section className="bg-body">
        <LazySection placeholderHeight="600px">
          <BookTable />
        </LazySection>
        <LazySection placeholderHeight="400px">
          <ClientReviews />
        </LazySection>
      </section>
      <LazySection placeholderHeight="0px">
        <AudioPlayer />
      </LazySection>
    </>
  );
}
