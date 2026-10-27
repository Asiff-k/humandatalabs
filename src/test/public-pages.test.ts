// @vitest-environment node
import { describe, expect, it } from "vitest";
import { publicRoutes } from "@/lib/seo";
import { faq } from "@/content/faq";

// Fetch the actual rendered HTML, not a metadata mock, so H1 and SSR regressions fail.
describe("Public server-rendered pages", () => {
  it.each(publicRoutes)("renders indexable metadata and one H1 for %s", async (path) => {
    const response = await fetch(`http://localhost:8080${path}`, { redirect: "manual" });
    const html = await response.text();
    expect(response.status).toBe(200);
    expect([...html.matchAll(/<h1(?:\s|>)/g)]).toHaveLength(1);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    expect(title).toContain("HumanData Labs");
    expect(title.length).toBeGreaterThanOrEqual(30);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(html).toContain(`rel="canonical" href="https://humandatalabs.tech${path === "/" ? "" : path}"`);
    expect(html).not.toMatch(/<meta[^>]+(?:noindex|nofollow)/i);
    expect(response.headers.get("x-robots-tag") ?? "").not.toMatch(/noindex|nofollow/i);
  });
  it("returns a real 404 with page-only noindex and a home link", async () => {
    const response = await fetch("http://localhost:8080/audit-missing-page");
    const html = await response.text();
    expect(response.status).toBe(404);
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).toContain('href="/"');
  });
  it("renders FAQ structured data from the same content array", async () => {
    const html = await (await fetch("http://localhost:8080/faq")).text();
    const scripts = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1] ?? "{}"));
    const schema = scripts.find(item => item["@type"] === "FAQPage");
    expect(schema.mainEntity.map((item: { name: string }) => item.name)).toEqual(faq.map(item => item.q));
  });
});