import socialImage from "@/assets/aaditya-hero.jpg";

export const SITE_URL = "https://adityafurnitures.com";

const absoluteUrl = (value: string) => new URL(value, SITE_URL).toString();

export function createSeo({
  title,
  description,
  path,
  image = socialImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "product";
}) {
  const canonical = absoluteUrl(path);
  const socialImageUrl = absoluteUrl(image);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Aditya Furniture and Interior" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: socialImageUrl },
      { property: "og:image:alt", content: "Aditya Furniture and Interior showroom" },
      { property: "og:site_name", content: "Aditya Furniture and Interior" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImageUrl },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
