import socialImage from "@/assets/aaditya-hero.jpg";

export const SITE_URL = "https://www.adityainteriordesign.com";

export const BASE_SEO_KEYWORDS = [
  "interior designers in Pune",
  "home interior designers Pune",
  "complete home interiors Pune",
  "modular kitchen Pune",
  "custom furniture Pune",
  "furniture manufacturers Pune",
  "wardrobes Pune",
  "TV unit design Pune",
  "false ceiling Pune",
  "wall panelling Pune",
];

const absoluteUrl = (value: string) => new URL(value, SITE_URL).toString();

export function createSeo({
  title,
  description,
  path,
  image = socialImage,
  type = "website",
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "product";
  keywords?: string[];
}) {
  const canonical = absoluteUrl(path);
  const socialImageUrl = absoluteUrl(image);
  const pageKeywords = [...new Set([...keywords, ...BASE_SEO_KEYWORDS])].join(", ");

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: pageKeywords },
      { name: "author", content: "Aditya Furniture and Interior" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: socialImageUrl },
      { property: "og:image:alt", content: "Aditya Furniture and Interior showroom" },
      { property: "og:site_name", content: "Aditya Furniture and Interior" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImageUrl },
      { name: "twitter:image:alt", content: "Aditya Furniture and Interior showroom" },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
