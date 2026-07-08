"use client";

import { useState } from "react";
import { Branches } from "@/constants/contact_data";
import ContactInfo from "./ContactInfo";
import BranchDirectory from "./BranchDirectory";
import InteractiveMap from "./InteractiveMap";
import ContactForm from "./ContactForm";
import QuickContact from "./QuickContact";
import ContactFAQ from "./ContactFAQ";
import ContactCTA from "./ContactCTA";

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
