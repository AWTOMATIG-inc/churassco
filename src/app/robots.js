export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/dashboard", "/api", "/auth"],
    },
    sitemap: "https://churrascobd.com/sitemap.xml",
  };
}
