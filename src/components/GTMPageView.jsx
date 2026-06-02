"use client";
import { pushToDataLayer } from "@/lib/gtm";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const MENU_CATEGORIES = {
  "fish-and-platters": "Fish & Platters",
  "noodlles-and-pasta": "Noodles & Pasta",
  "salad-and-kebab": "Salad & Kebab",
  beverages: "Beverages",
  "bread-and-dessert": "Bread & Dessert",
};

export default function GTMPageView() {
  const pathname = usePathname();

  useEffect(() => {
    pushToDataLayer({ event: "page_view", page_path: pathname });

    const menuSlug = pathname.startsWith("/menu/")
      ? pathname.slice("/menu/".length)
      : null;

    if (menuSlug && MENU_CATEGORIES[menuSlug]) {
      pushToDataLayer({
        event: "menu_category_view",
        menu_category: MENU_CATEGORIES[menuSlug],
      });
    }
  }, [pathname]);

  return null;
}
