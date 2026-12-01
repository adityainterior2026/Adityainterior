import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/furniture-data";
import { services } from "@/lib/service-data";
import {
  SERVICE_SEO_CONFIG,
  SITE_URL,
  STATIC_SEO_CONFIG,
  createProductSeo,
  createServiceSeo,
  getSiteStructuredDataScripts,
  getStaticSeo,
} from "@/lib/seo";

type HeadResult = ReturnType<typeof getStaticSeo>;

const metaContent = (head: HeadResult, key: string, kind: "name" | "property" = "name") =>
  head.meta.find((item) => item[kind] === key)?.content;

const titleContent = (head: HeadResult) => head.meta.find((item) => "title" in item)?.title;

const parseJsonLd = (scripts: { children: string }[]) =>
  scripts.flatMap((script) => {
    const parsed = JSON.parse(script.children) as { "@graph": Record<string, unknown>[] };
    return parsed["@graph"];
  });

describe("central SEO configuration", () => {
  it("provides unique, search-friendly metadata for every static page", () => {
    const entries = Object.entries(STATIC_SEO_CONFIG);
    const titles = entries.map(([, config]) => config.title);
    const descriptions = entries.map(([, config]) => config.description);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);

    for (const [key, config] of entries) {
      expect(config.title.length, `${key} title length`).toBeGreaterThanOrEqual(45);
      expect(config.title.length, `${key} title length`).toBeLessThanOrEqual(65);
      expect(config.description.length, `${key} description length`).toBeGreaterThanOrEqual(130);
      expect(config.description.length, `${key} description length`).toBeLessThanOrEqual(165);

      const head = getStaticSeo(key as keyof typeof STATIC_SEO_CONFIG);
      expect(titleContent(head)).toBe(config.title);
      expect(metaContent(head, "description")).toBe(config.description);
      expect(metaContent(head, "og:url", "property")).toBe(
        new URL(config.path, SITE_URL).toString(),
      );
      expect(metaContent(head, "og:image", "property")).toMatch(/^https:\/\//);
      expect(head.links).toEqual([
        { rel: "canonical", href: new URL(config.path, SITE_URL).toString() },
      ]);
    }
  });

  it("covers every service with unique metadata and valid Service schema", () => {
    expect(Object.keys(SERVICE_SEO_CONFIG).sort()).toEqual(
      services.map((service) => service.id).sort(),
    );
    expect(new Set(Object.values(SERVICE_SEO_CONFIG).map((config) => config.title)).size).toBe(
      services.length,
    );

    for (const service of services) {
      const config = SERVICE_SEO_CONFIG[service.id]!;
      expect(config.title.length, `${service.id} title length`).toBeGreaterThanOrEqual(45);
      expect(config.title.length, `${service.id} title length`).toBeLessThanOrEqual(65);
      expect(config.description.length, `${service.id} description length`).toBeGreaterThanOrEqual(
        130,
      );
      expect(config.description.length, `${service.id} description length`).toBeLessThanOrEqual(
        165,
      );

      const head = createServiceSeo(service);
      const schemas = parseJsonLd(head.scripts);
      expect(schemas.some((schema) => schema["@type"] === "Service")).toBe(true);
      expect(schemas.some((schema) => schema["@type"] === "BreadcrumbList")).toBe(true);
      expect(head.links[0]?.href).toBe(`${SITE_URL}/services/${service.id}`);
    }
  });

  it("creates unique canonical metadata for every product", () => {
    const heads = products.map(createProductSeo);
    const titles = heads.map(titleContent);
    const descriptions = heads.map((head) => metaContent(head, "description"));

    expect(new Set(titles).size).toBe(products.length);
    expect(new Set(descriptions).size).toBe(products.length);
    for (const [index, head] of heads.entries()) {
      expect(head.links[0]?.href).toBe(`${SITE_URL}/products/${products[index]!.id}`);
      expect(metaContent(head, "og:image", "property")).toMatch(/^https:\/\//);
      expect(parseJsonLd(head.scripts).some((schema) => schema["@type"] === "BreadcrumbList")).toBe(
        true,
      );
    }
  });

  it("includes Organization, LocalBusiness subtypes and WebSite structured data", () => {
    const schemas = parseJsonLd(getSiteStructuredDataScripts());
    expect(schemas.some((schema) => schema["@type"] === "Organization")).toBe(true);
    expect(schemas.some((schema) => schema["@type"] === "WebSite")).toBe(true);
    expect(
      schemas.some(
        (schema) =>
          Array.isArray(schema["@type"]) &&
          schema["@type"].includes("FurnitureStore") &&
          schema["@type"].includes("HomeAndConstructionBusiness"),
      ),
    ).toBe(true);
    expect(JSON.stringify(schemas)).not.toMatch(/aggregateRating|reviewCount|"review"/i);
  });
});

describe("crawl directives", () => {
  it("keeps sitemap coverage synchronized with every indexable route", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    const expectedUrls = [
      ...Object.values(STATIC_SEO_CONFIG).map((config) =>
        new URL(config.path, SITE_URL).toString(),
      ),
      ...products.map((product) => `${SITE_URL}/products/${product.id}`),
      ...services.map((service) => `${SITE_URL}/services/${service.id}`),
    ];

    expect(new Set(sitemapUrls)).toEqual(new Set(expectedUrls));
    expect(sitemapUrls).toHaveLength(expectedUrls.length);
  });

  it("allows crawling and advertises the canonical sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toMatch(/User-agent: \*/);
    expect(robots).toMatch(/Allow: \//);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
