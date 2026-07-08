/**
 * Reusable SEO Metadata Constructor.
 * Generates structured tags for HTML layouts, alternate canonicals, and openGraph integrations.
 * 
 * @param {Object} [params={}] - Meta configurations parameters.
 * @param {string} [params.title] - Page browser title.
 * @param {string} [params.description] - Page description text snippet.
 * @param {string} [params.path] - Relative route path (e.g. '/about-us').
 * @param {string} [params.ogImage] - Path to OpenGraph social cover image.
 * @param {boolean} [params.noIndex=false] - Instructs crawlers to exclude the page if true.
 * @returns {Object} Optimized Next.js Metadata configuration object.
 */
export function constructMetadata({
  title = "Churrasco Restaurant | Authentic Brazilian Flame-Grilled Barbecue",
  description = "Experience the rich flavor of authentic Brazilian flame-grilled barbecue at Churrasco in Khilgaon, Dhaka. Succulent meats carved at your table with premium sides.",
  path = "",
  ogImage = "/images/churrasco-og.png",
  noIndex = false,
} = {}) {
  const url = `https://churrascobd.com${path}`;

  return {
    title,
    description,
    metadataBase: new URL("https://churrascobd.com"),
    alternates: {
      canonical: url,
    },
    icons: {
      icon: "/favicon.png",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Churrasco Restaurant",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@ChurrascoBD",
      site: "@ChurrascoBD",
    },
    authors: [{ name: "Churrasco Restaurant" }],
    creator: "Churrasco Restaurant",
    publisher: "Churrasco Restaurant",
    applicationName: "Churrasco Restaurant",
    category: "Restaurant",
    referrer: "origin-when-cross-origin",
  };
}
