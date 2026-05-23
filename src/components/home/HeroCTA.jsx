"use client";
import ButtonWithBorder from "@/components/ButtonWithBorder";
import { pushToDataLayer } from "@/lib/gtm";

export default function HeroCTA() {
  function handleClick() {
    pushToDataLayer({
      event: "cta_click",
      cta_label: "Book a table",
      cta_location: "home_hero",
    });
  }

  return (
    <ButtonWithBorder
      name="Book a table"
      link={true}
      href="/book-table"
      onClick={handleClick}
    />
  );
}
