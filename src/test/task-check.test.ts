import { describe, expect, it } from "vitest";
import { categories, categoryFromSlug, matchTask } from "@/content/categories";

describe("Workplace task matching", () => {
  it("matches oil change to automotive", () => {
    expect(matchTask("oil change")).toMatchObject({ kind: "matched", category: { slug: "automotive" } });
  });
  it("rejects a task in my kitchen at home", () => {
    expect(matchTask("my kitchen at home")).toEqual({ kind: "home" });
  });
  it("checks home eligibility before category keywords", () => {
    for (const word of ["home", "house", "my kitchen", "bedroom", "living room", "household", "laundry", "chores"]) {
      expect(matchTask(`${word} oil change`)).toEqual({ kind: "home" });
    }
  });
  it("matches every supplied category keyword case-insensitively", () => {
    for (const category of categories) for (const keyword of category.keywords) {
      expect(matchTask(keyword.toUpperCase())).toMatchObject({ kind: "matched", category: { slug: category.slug } });
    }
  });
  it("matches the three refill examples", () => {
    expect(matchTask("pipe fitting in a workshop")).toMatchObject({ category: { slug: "plumbing-hvac-electrical" } });
    expect(matchTask("order picking in a warehouse")).toMatchObject({ category: { slug: "warehousing" } });
    expect(matchTask("food prep in a restaurant kitchen")).toMatchObject({ category: { slug: "restaurants" } });
  });
  it("returns unknown for an unmatched task", () => {
    expect(matchTask("astronomy observation")).toEqual({ kind: "unknown" });
  });
  it("resolves the automotive inquiry slug to the form option", () => {
    expect(categoryFromSlug("automotive")?.name).toBe("Automotive services and repair");
    expect(categoryFromSlug("unlisted")).toBeUndefined();
  });
});