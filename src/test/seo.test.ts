import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { organizationJsonLd, site } from "@/content/site";
import { pageHead, publicRoutes, sitemapXml } from "@/lib/seo";

describe("Production domain", () => {
  it("uses the HTTPS apex domain", () => {
    expect(site.url).toBe("https://humandatalabs.tech");
  });
  it("uses the approved mailbox", () => {
    expect(site.email).toEqual({ value: "manager@humandatalabs.tech", placeholder: false });
  });
  it("lists LinkedIn and the contact email in Organization data", () => {
    expect(organizationJsonLd.sameAs).toEqual(["https://www.linkedin.com/company/144039934/"]);
    expect(organizationJsonLd.email).toBe("manager@humandatalabs.tech");
    expect(organizationJsonLd.contactPoint.email).toBe("manager@humandatalabs.tech");
    expect(organizationJsonLd.contactPoint.telephone).toBe("+8801305273979");
  });
  it("uses absolute Organization URLs", () => {
    expect(organizationJsonLd.url).toBe("https://humandatalabs.tech");
    expect(organizationJsonLd.logo).toBe("https://humandatalabs.tech/brand/favicon-512.png");
  });
  it.each(publicRoutes)("self-references %s in canonical and OG URLs", (path) => {
    const head = pageHead({ title: "HumanData Labs", description: "POV data", path });
    const expected = `https://humandatalabs.tech${path === "/" ? "" : path}`;
    expect(head.links).toEqual([{ rel: "canonical", href: expected }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: expected });
  });
  it("uses the requested social image and dimensions", () => {
    const { meta } = pageHead({ title: "HumanData Labs", description: "POV data", path: "/" });
    expect(meta).toContainEqual({ property: "og:image", content: "https://humandatalabs.tech/brand/og-image.jpg" });
    expect(meta).toContainEqual({ name: "twitter:image", content: "https://humandatalabs.tech/brand/og-image.jpg" });
    expect(meta).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(meta).toContainEqual({ property: "og:image:height", content: "630" });
  });
  it("keeps the static and served sitemaps aligned with publicRoutes", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    expect(urls).toEqual(publicRoutes.map((path) => `${site.url}${path === "/" ? "" : path}`));
    expect(xml.trim()).toBe(sitemapXml().trim());
  });
});