export default function sitemap() {
  const baseUrl = "https://churrascobd.com";

  const routes = [
    "",
    "/about-us",
    "/book-table",
    "/chefs-special",
    "/menu/beverages",
    "/menu/bread-and-dessert",
    "/menu/fish-and-platters",
    "/menu/noodlles-and-pasta",
    "/menu/salad-and-kebab",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
