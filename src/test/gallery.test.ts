import { describe, expect, it } from "vitest";
import { galleryItems } from "@/content/gallery";
import { mountDomeAfterLoad, hasReferenceImagery } from "@/lib/gallery";

describe("Reference gallery rules", () => {
  it("uses all 29 reviewed photos in the approved order", () => {
    expect(galleryItems).toHaveLength(29);
    expect(galleryItems[0]?.name).toBe("dome-01-food-prep");
    expect(galleryItems[28]?.name).toBe("dome-29-carving");
  });
  it("clears Unsplash, Pexels and own images but not unknown sources", () => {
    expect(galleryItems.filter(item => !item.cleared).map(item => item.name)).toEqual([
      "dome-21-washing-produce", "dome-22-laundry", "dome-23-laundry-basket",
      "dome-27-washing-machine", "dome-28-shelf-folding", "dome-29-carving",
    ]);
    expect(galleryItems.filter(item => item.source === "Unsplash" || item.source === "Pexels").every(item => item.cleared)).toBe(true);
  });
  it("keeps the reference flag when any image remains uncleared", () => {
    expect(hasReferenceImagery(galleryItems.map((item, index) => ({ ...item, cleared: index !== 12 })))).toBe(true);
  });
  it("removes the reference flag only when all images are cleared", () => {
    expect(hasReferenceImagery(galleryItems.map(item => ({ ...item, cleared: true })))).toBe(false);
  });
  it("mounts a fine desktop pointer after load and idle", () => {
    expect(mountDomeAfterLoad(true, false)).toBe(true);
  });
  it("mounts near the viewport at mobile widths even with a fine pointer", () => {
    expect(mountDomeAfterLoad(true, true)).toBe(false);
  });
  it("mounts touch devices near the viewport", () => {
    expect(mountDomeAfterLoad(false, false)).toBe(false);
    expect(mountDomeAfterLoad(false, true)).toBe(false);
  });
});