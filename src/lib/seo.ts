import socialImage from "@/assets/aaditya-hero.jpg";
import aboutImage from "@/assets/aaditya-craft.jpg";
import collectionsImage from "@/assets/service-modular-kitchen.png";
import customFurnitureImage from "@/assets/custom-kitchen-configurator.png";
import projectsImage from "@/assets/service-full-home.png";
import enquiryImage from "@/assets/aaditya-office.jpg";
import type { Product } from "@/lib/furniture-data";
import type { Service } from "@/lib/service-data";

export const SITE_URL = "https://www.adityainteriordesign.com";
export const SITE_NAME = "Aditya Furniture & Interior";
export const DEFAULT_SOCIAL_IMAGE_ALT =
  "Aditya Furniture & Interior complete home interior and furniture design in Pune";

export const BASE_SEO_KEYWORDS = [
  "interior designers in Pune",
  "furniture manufacturers in Pune",
  "modular kitchen Pune",
  "customized furniture Pune",
  "complete home interiors Pune",
  "2 BHK interior design Pune",
  "3 BHK interior design Pune",
  "turnkey interior solutions Pune",
];

type JsonLd = Record<string, unknown>;

type BreadcrumbItem = {
  name: string;
  path: string;
};

type SeoDefinition = {
  title: string;
  description: string;
  path: string;
  keywords: readonly string[];
  breadcrumbLabel?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "product";
};

export const STATIC_SEO_CONFIG = {
  home: {
    title: "Interior Designers in Pune | Aditya Furniture & Interior",
    description:
      "Plan modular kitchens, customized furniture, and 2 BHK or 3 BHK interiors with direct furniture manufacturers and turnkey interior designers in Pune.",
    path: "/",
    keywords: [
      "interior designers in Pune",
      "furniture manufacturers in Pune",
      "2 BHK interior design Pune",
      "3 BHK interior design Pune",
      "turnkey interior solutions Pune",
    ],
    image: socialImage,
    imageAlt: DEFAULT_SOCIAL_IMAGE_ALT,
  },
  about: {
    title: "About Aditya Furniture & Interior Manufacturers Pune",
    description:
      "Meet Aditya Furniture & Interior, Pune-based direct manufacturers delivering measurement, 3D design, furniture production and complete home installation.",
    path: "/about",
    keywords: [
      "furniture manufacturers in Pune",
      "interior design company Pune",
      "direct furniture manufacturer Pune",
      "end-to-end interiors Pune",
    ],
    breadcrumbLabel: "About",
    image: aboutImage,
    imageAlt: "Furniture manufacturing and interior design craftsmanship in Pune",
  },
  collections: {
    title: "Interior Design Services & Furniture in Pune | Aditya",
    description:
      "Explore modular kitchens, wardrobes, TV units, bedroom furniture, false ceilings, painting, wall panelling and complete home interior services in Pune.",
    path: "/collections",
    keywords: [
      "interior design services Pune",
      "modular kitchen Pune",
      "wardrobe manufacturers Pune",
      "complete home interiors Pune",
    ],
    breadcrumbLabel: "Services",
    image: collectionsImage,
    imageAlt: "Modular kitchen and complete interior design services in Pune",
  },
  customFurniture: {
    title: "Customized Furniture Manufacturers in Pune | Aditya",
    description:
      "Order customized furniture in Pune, including beds, wardrobes, sofas, dining tables, TV units and modular kitchens, made to your space and finish.",
    path: "/custom-furniture",
    keywords: [
      "customized furniture Pune",
      "furniture manufacturers in Pune",
      "made-to-measure furniture Pune",
      "custom furniture design Pune",
    ],
    breadcrumbLabel: "Custom Furniture",
    image: customFurnitureImage,
    imageAlt: "Customized modular furniture and kitchen finishes for Pune homes",
  },
  projects: {
    title: "Home Interior Design Ideas & Projects in Pune | Aditya",
    description:
      "Browse interior design ideas for Pune homes, including modular kitchens, wardrobes, bedrooms, living rooms, ceilings, wall panels and complete interiors.",
    path: "/projects",
    keywords: [
      "home interior design ideas Pune",
      "modular kitchen designs Pune",
      "bedroom interior design Pune",
      "living room interiors Pune",
    ],
    breadcrumbLabel: "Projects & Ideas",
    image: projectsImage,
    imageAlt: "Complete home interior design inspiration for Pune residences",
  },
  enquiry: {
    title: "Turnkey Home Interior Consultation in Pune | Aditya",
    description:
      "Discuss 2 BHK, 3 BHK and turnkey interior solutions in Pune, including measurement, 3D design, direct manufacturing, installation and project quotations.",
    path: "/wholesale",
    keywords: [
      "turnkey interior solutions Pune",
      "2 BHK interior design Pune",
      "3 BHK interior design Pune",
      "home interior quotation Pune",
    ],
    breadcrumbLabel: "Project Enquiry",
    image: enquiryImage,
    imageAlt: "Turnkey home interior consultation and planning in Pune",
  },
  contact: {
    title: "Contact Interior Designers in Pune | Aditya Furniture",
    description:
      "Contact Aditya Furniture & Interior in Pune for modular kitchens, custom furniture, complete home interiors, showroom visits and project quotations.",
    path: "/contact",
    keywords: [
      "contact interior designers Pune",
      "interior showroom Pune",
      "home interior consultation Pune",
      "interior quotation Pune",
    ],
    breadcrumbLabel: "Contact",
    image: socialImage,
    imageAlt: DEFAULT_SOCIAL_IMAGE_ALT,
  },
} as const satisfies Record<string, SeoDefinition>;

export type StaticSeoKey = keyof typeof STATIC_SEO_CONFIG;

export const SERVICE_SEO_CONFIG: Record<
  string,
  { title: string; description: string; keywords: readonly string[] }
> = {
  "modular-kitchen": {
    title: "Modular Kitchen in Pune | Aditya Furniture & Interior",
    description:
      "Plan a modular kitchen in Pune with L-shape, U-shape, parallel, straight or island layouts, factory-made cabinets, premium hardware and custom finishes.",
    keywords: ["modular kitchen Pune", "modular kitchen manufacturers Pune", "custom kitchen Pune"],
  },
  "customized-furniture": {
    title: "Customized Furniture Pune | Aditya Furniture & Interior",
    description:
      "Get customized furniture in Pune, made in our factory for your dimensions, storage needs and preferred finishes, from individual pieces to complete rooms.",
    keywords: [
      "customized furniture Pune",
      "custom furniture manufacturers Pune",
      "made-to-order furniture Pune",
    ],
  },
  "false-ceiling": {
    title: "False Ceiling Services Pune | Aditya Furniture & Interior",
    description:
      "Plan POP, gypsum, grid and designer false ceilings in Pune with cove lighting, layered details and practical layouts coordinated for your room interiors.",
    keywords: ["false ceiling Pune", "gypsum ceiling Pune", "POP ceiling design Pune"],
  },
  "wardrobes-cupboards": {
    title: "Wardrobe Manufacturers Pune | Aditya Furniture & Interior",
    description:
      "Order sliding, hinged or walk-in wardrobes in Pune, manufactured to your room dimensions with customized storage, materials, hardware and finishes.",
    keywords: ["wardrobe manufacturers Pune", "custom wardrobes Pune", "sliding wardrobe Pune"],
  },
  "tv-unit-living-wall": {
    title: "Custom TV Units Pune | Aditya Furniture & Interior",
    description:
      "Design a custom TV unit or living wall in Pune with coordinated storage, display shelves, wall panels, lighting and finishes made for your living room.",
    keywords: ["custom TV unit Pune", "TV wall design Pune", "living room wall unit Pune"],
  },
  "bedroom-furniture": {
    title: "Bedroom Furniture Pune | Aditya Furniture & Interior",
    description:
      "Choose custom bedroom furniture in Pune, including storage beds, bedside tables, dressing units and coordinated bedroom sets manufactured for your space.",
    keywords: ["bedroom furniture Pune", "custom beds Pune", "bedroom set manufacturers Pune"],
  },
  "sofa-furnishing": {
    title: "Custom Sofa Set Manufacturers Pune | Aditya Furniture",
    description:
      "Order custom sofa sets in Pune, including 5-seater, L-shape and recliner options with upholstery, dimensions and configurations planned for your home.",
    keywords: ["sofa manufacturers Pune", "custom sofa Pune", "L shape sofa Pune"],
  },
  "dining-furniture": {
    title: "Dining Furniture Pune | Aditya Furniture & Interior",
    description:
      "Explore custom dining furniture in Pune, including made-to-order dining tables, chairs and coordinated storage in sizes and finishes suited to your home.",
    keywords: [
      "dining furniture Pune",
      "dining table manufacturers Pune",
      "custom dining table Pune",
    ],
  },
  "study-office-furniture": {
    title: "Custom Study & Office Furniture Pune | Aditya Furniture",
    description:
      "Plan study tables, home workstations, office storage and customized office furniture in Pune, manufactured around your space and practical requirements.",
    keywords: ["study table Pune", "office furniture Pune", "custom workstation Pune"],
  },
  "pooja-unit-mandir": {
    title: "Custom Pooja Units Pune | Aditya Furniture & Interior",
    description:
      "Create a compact or full-size pooja unit in Pune with customized storage, jali details, lighting, materials and finishes designed for your available space.",
    keywords: ["pooja unit Pune", "custom mandir Pune", "wooden pooja unit Pune"],
  },
  "wall-painting": {
    title: "Interior Wall Painting Services Pune | Aditya Furniture",
    description:
      "Coordinate interior wall painting in Pune with surface preparation, colour planning and finishes that complement your furniture and complete home interior.",
    keywords: ["wall painting Pune", "interior painting Pune", "home painting services Pune"],
  },
  "wall-panelling": {
    title: "Interior Wall Panelling Pune | Aditya Furniture & Interior",
    description:
      "Design wall panelling in Pune using fluted, wooden, laminate or decorative finishes coordinated with TV units, bedrooms and complete living spaces.",
    keywords: ["wall panelling Pune", "fluted wall panels Pune", "wooden wall panels Pune"],
  },
  "total-home-interior": {
    title: "Complete Home Interior Services Pune | Aditya Furniture",
    description:
      "Plan complete home interiors in Pune with measurement, 3D design, modular kitchens, custom furniture, ceilings, wall finishes, manufacturing and installation.",
    keywords: [
      "complete home interiors Pune",
      "turnkey interior solutions Pune",
      "2 BHK interior design Pune",
      "3 BHK interior design Pune",
    ],
  },
};

export const absoluteUrl = (value: string) => new URL(value, SITE_URL).toString();

const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const jsonLdScript = (schemas: JsonLd[]) => ({
  type: "application/ld+json",
  children: safeJson({ "@context": "https://schema.org", "@graph": schemas }),
});

const breadcrumbSchema = (items: BreadcrumbItem[]): JsonLd => ({
  "@type": "BreadcrumbList",
  "@id": `${absoluteUrl(items.at(-1)?.path ?? "/")}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export function createSeo({
  title,
  description,
  path,
  image = socialImage,
  imageAlt = DEFAULT_SOCIAL_IMAGE_ALT,
  type = "website",
  keywords,
  breadcrumbItems = [],
  schemas = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "product";
  keywords: readonly string[];
  breadcrumbItems?: BreadcrumbItem[];
  schemas?: JsonLd[];
}) {
  const canonical = absoluteUrl(path);
  const socialImageUrl = absoluteUrl(image);
  const pageKeywords = [...new Set(keywords)].join(", ");
  const pageSchemas: JsonLd[] = [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#localbusiness` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: socialImageUrl,
        caption: imageAlt,
      },
    },
    ...schemas,
  ];

  if (breadcrumbItems.length >= 2) pageSchemas.push(breadcrumbSchema(breadcrumbItems));

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: pageKeywords },
      { name: "author", content: SITE_NAME },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: socialImageUrl },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [jsonLdScript(pageSchemas)],
  };
}

export function getStaticSeo(key: StaticSeoKey) {
  const config = STATIC_SEO_CONFIG[key];
  const breadcrumbs =
    config.path === "/"
      ? []
      : [
          { name: "Home", path: "/" },
          { name: config.breadcrumbLabel, path: config.path },
        ];

  return createSeo({
    ...config,
    keywords: config.keywords,
    breadcrumbItems: breadcrumbs,
  });
}

export function createServiceSeo(service: Service) {
  const config = SERVICE_SEO_CONFIG[service.id] ?? {
    title: `${service.name} in Pune | ${SITE_NAME}`,
    description: `${service.shortDescription} Planned for Pune homes by ${SITE_NAME}.`,
    keywords: [`${service.name} Pune`, "interior design services Pune"],
  };
  const path = `/services/${service.id}`;

  return createSeo({
    ...config,
    path,
    image: service.image,
    imageAlt: service.imageAlt,
    breadcrumbItems: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/collections" },
      { name: service.name, path },
    ],
    schemas: [
      {
        "@type": "Service",
        "@id": `${absoluteUrl(path)}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url: absoluteUrl(path),
        image: absoluteUrl(service.image),
        areaServed: { "@type": "City", name: "Pune" },
        provider: { "@id": `${SITE_URL}/#localbusiness` },
      },
    ],
  });
}

export function createProductSeo(product: Product) {
  const path = `/products/${product.id}`;
  const title = `${product.name} Pune | ${SITE_NAME}`;
  const description = `Explore ${product.name}, a made-to-order piece manufactured in Pune for ${product.category.toLowerCase()} spaces. Choose custom dimensions, materials and finishes.`;

  return createSeo({
    title,
    description,
    path,
    image: product.image,
    imageAlt: `${product.name}, made-to-order ${product.category.toLowerCase()} furniture in Pune`,
    type: "product",
    keywords: [
      `${product.name} Pune`,
      `${product.category} furniture Pune`,
      "customized furniture Pune",
    ],
    breadcrumbItems: [
      { name: "Home", path: "/" },
      { name: "Furniture Collections", path: "/collections" },
      { name: product.name, path },
    ],
  });
}

export function getSiteStructuredDataScripts() {
  const organization: JsonLd = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.webp` },
    email: "Interiorfurniture4@gmail.com",
    telephone: "+919860196472",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 1, Titan Tower, Survey No. 39/A-1, near HDFC Bank",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+919860196472",
      email: "Interiorfurniture4@gmail.com",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };

  const localBusiness: JsonLd = {
    "@type": ["FurnitureStore", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: absoluteUrl(socialImage),
    logo: `${SITE_URL}/favicon.webp`,
    email: "Interiorfurniture4@gmail.com",
    telephone: "+919860196472",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 1, Titan Tower, Survey No. 39/A-1, near HDFC Bank",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 18.5481486, longitude: 73.920848 },
    areaServed: { "@type": "City", name: "Pune" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "20:30",
    },
  };

  const website: JsonLd = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return [jsonLdScript([organization, localBusiness, website])];
}
