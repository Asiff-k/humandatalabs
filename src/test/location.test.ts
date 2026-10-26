import { describe, expect, it } from "vitest";
import { organizationJsonLd, site } from "@/content/site";
import { regionConnections, regions } from "@/content/regions";

describe("Region-only location rules", () => {
  it("keeps the neutral WhatsApp number unconfirmed", () => {
    expect(site.whatsapp).toEqual({ value: "+00 0000 000000", placeholder: true });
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
  it("connects the three region clusters to one another, not a home hub", () => {
    expect(regionConnections).toEqual([
      { from: "Asia", to: "Africa" },
      { from: "Africa", to: "Latin America" },
      { from: "Latin America", to: "Asia" },
    ]);
  });
});