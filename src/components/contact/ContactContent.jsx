"use client";

import { useState } from "react";
import { Branches } from "@/constants/contact_data";
import ContactInfo from "./ContactInfo";
import BranchDirectory from "./BranchDirectory";
import dynamic from "next/dynamic";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), { ssr: true });
const ContactForm = dynamic(() => import("./ContactForm"), { ssr: true });
const QuickContact = dynamic(() => import("./QuickContact"), { ssr: true });
const ContactFAQ = dynamic(() => import("./ContactFAQ"), { ssr: true });
const ContactCTA = dynamic(() => import("./ContactCTA"), { ssr: true });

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
      <InteractiveMap branch={activeBranch} />

      {/* 5. Contact Form */}
      <ContactForm />

      {/* 6. Quick Contact Actions */}
      <QuickContact />

      {/* 7. Contact FAQs */}
      <ContactFAQ />

      {/* 8. Call to Action */}
      <ContactCTA />
    </>
  );
}
