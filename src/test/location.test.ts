import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { organizationJsonLd, site } from "@/content/site";
import { hub, regions } from "@/content/regions";

describe("Region-only location rules", () => {
  it("uses only the approved phone number, also for WhatsApp", () => {
    expect(site.phones.map((p) => p.display)).toEqual(["+880 1305-273979"]);
    expect(site.whatsapp.href).toBe("https://wa.me/8801305273979");
  });
  it("never names the home country or city anywhere in the site source", () => {
    const files = execSync("git ls-files src public", { encoding: "utf8" }).split("\n").filter((f) => /\.(tsx?|txt|xml|json|md|css)$/.test(f) && !f.endsWith("location.test.ts"));
    const banned = new RegExp(["Bangla" + "desh", "Dha" + "ka"].join("|"), "i");
    for (const f of files) expect(banned.test(readFileSync(f, "utf8")), f).toBe(false);
    const numbers = files.flatMap((f) => readFileSync(f, "utf8").match(/\+880[\d\s-]*\d|880\d{10}/g) ?? []);
    const approved = ["+880 1305-273979", "+8801305273979", "8801305273979"];
    for (const n of numbers) expect(approved).toContain(n);
    const retired = /1707[\s-]?613617|1747[\s-]?699172/;
    for (const f of files) expect(retired.test(readFileSync(f, "utf8")), f).toBe(false);
  });
  it("omits a company address and country from Organization data", () => {
    expect(organizationJsonLd).not.toHaveProperty("address");
    expect(organizationJsonLd).not.toHaveProperty("addressCountry");
  });
  it("does not store a company country or base", () => {
    expect(site).not.toHaveProperty("country");
    expect(site).not.toHaveProperty("base");
  });
  it("keeps the legal entity address marked for management confirmation", () => {
    expect(site.legalEntity).toEqual({ value: "[Registered company name and address]", placeholder: true });
  });
  it("limits map regions to Asia, Africa and Latin America", () => {
    expect(regions.map((region) => region.name)).toEqual(["Asia", "Africa", "Latin America"]);
  });
  it("draws the map arcs from one hub, stored as unnamed coordinates", () => {
    expect(hub).toEqual([90.4, 23.7]);
    expect(regions.flatMap((region) => region.nodes)).toHaveLength(9);
  });
});