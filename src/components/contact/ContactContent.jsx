"use client";

import { useState } from "react";
import { Branches } from "@/constants/contact_data";
import ContactInfo from "./ContactInfo";
import BranchDirectory from "./BranchDirectory";
import LazySection from "@/components/LazySection";
import dynamic from "next/dynamic";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), { ssr: false });
const ContactForm = dynamic(() => import("./ContactForm"), { ssr: false });
const QuickContact = dynamic(() => import("./QuickContact"), { ssr: false });
const ContactFAQ = dynamic(() => import("./ContactFAQ"), { ssr: false });
const ContactCTA = dynamic(() => import("./ContactCTA"), { ssr: false });

export default function ContactContent() {
  const [activeBranchId, setActiveBranchId] = useState("khilgaon");

  const activeBranch = Branches.find((b) => b.id === activeBranchId) || Branches[0];

  const handleSelectBranch = (id) => {
    setActiveBranchId(id);
    
    // Smoothly scroll to the map container on branch select for better UX
    setTimeout(() => {
      const mapEl = document.getElementById("map-section");
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 100);
  };

  return (
    <>
      {/* 2. Contact Information Cards */}
      <ContactInfo />

      {/* 3. Branch Locations Selector */}
      <BranchDirectory
        activeBranchId={activeBranchId}
        onSelectBranch={handleSelectBranch}
      />

      {/* 4. Interactive Map display */}
      <LazySection placeholderHeight="600px">
        <InteractiveMap branch={activeBranch} />
      </LazySection>

      {/* 5. Contact Form */}
      <LazySection placeholderHeight="500px">
        <ContactForm />
      </LazySection>

      {/* 6. Quick Contact Actions */}
      <LazySection placeholderHeight="300px">
        <QuickContact />
      </LazySection>

      {/* 7. Contact FAQs */}
      <LazySection placeholderHeight="500px">
        <ContactFAQ />
      </LazySection>

      {/* 8. Call to Action */}
      <LazySection placeholderHeight="300px">
        <ContactCTA />
      </LazySection>
    </>
  );
}
