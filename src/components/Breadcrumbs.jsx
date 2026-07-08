"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  // Split paths into segments
  const segments = pathname.split("/").filter(Boolean);

  // Generate breadcrumb items
  const breadcrumbItems = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    // Fix common page typos in breadcrumbs formatting
    let label = segment
      .replace(/-/g, " ")
      .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());

    if (segment === "noodles-and-pasta") {
      label = "Noodles & Pasta";
    }

    return { href, label };
  });

  // Home item
  const allItems = [{ href: "/", label: "Home" }, ...breadcrumbItems];

  // Breadcrumb schema (JSON-LD)
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": allItems.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": `https://churrascobd.com${item.href}`,
    })),
  };

  return (
    <nav className="container py-4 text-sm" aria-label="Breadcrumb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className="flex flex-wrap items-center gap-2 text-white/60 font-helvetica">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 && <span className="text-orange" aria-hidden="true">&gt;</span>}
              {isLast ? (
                <span className="text-orange font-medium" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
