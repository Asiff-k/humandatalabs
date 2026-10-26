import { describe, expect, it } from "vitest";
import { galleryItems } from "@/content/gallery";
import { defaultGalleryView, hasReferenceImagery } from "@/lib/gallery";

describe("Reference gallery rules", () => {
  it("starts with all 13 reference images uncleared", () => {
    expect(galleryItems).toHaveLength(13);
    expect(galleryItems.every(item => item.cleared === false)).toBe(true);
  });
  it("keeps the reference flag when any image remains uncleared", () => {
    expect(hasReferenceImagery(galleryItems.map((item, index) => ({ ...item, cleared: index !== 12 })))).toBe(true);
  });
  it("removes the reference flag only when all images are cleared", () => {
    expect(hasReferenceImagery(galleryItems.map(item => ({ ...item, cleared: true })))).toBe(false);
  });
  it("defaults to the dome for a fine desktop pointer without reduced motion", () => {
    expect(defaultGalleryView(true, false, false)).toBe("dome");
  });
  it("defaults to the grid at mobile widths", () => {
    expect(defaultGalleryView(true, true, false)).toBe("grid");
  });
  it("defaults to the grid for touch devices", () => {
    expect(defaultGalleryView(false, false, false)).toBe("grid");
  });
  it("defaults to the grid with reduced motion", () => {
    expect(defaultGalleryView(true, false, true)).toBe("grid");
  });
});