import { describe, expect, it } from "vitest";
import { galleryItems } from "@/content/gallery";
import { mountDomeAfterLoad, hasReferenceImagery } from "@/lib/gallery";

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