import { describe, expect, it } from "vitest";
import { videos, videoRows, heroPhone } from "@/content/videos";
import { images, pageImages } from "@/content/images";

describe("Reviewed media rules", () => {
  it("keeps two ordered rows of 13 approved clips", () => {
    expect(videoRows.map(row => row.length)).toEqual([13, 13]);
    expect(videoRows[0]?.[0]?.slug).toBe("v-machine-press");
    expect(videoRows[0]?.[12]?.slug).toBe("v-unboxing");
    expect(videoRows[1]?.[0]?.slug).toBe("v-home-cooking");
    expect(videoRows[1]?.[12]?.slug).toBe("v-heat-tool");
    expect(videos).toHaveLength(26);
  });
  it("marks all approved clips as non-placeholder and separates stock from headcam", () => {
    expect(videos.every(item => !item.placeholder)).toBe(true);
    expect(videos.filter(item => item.source === "stock").every(item => !item.headcam)).toBe(true);
    expect(videos.filter(item => item.source === "own")).toHaveLength(9);
  });
  it("uses a distinct own headcam phone crop", () => {
    expect(heroPhone).toEqual({ slug: "v-phone-press", task: "Operating a machine press", category: "Manufacturing and fabrication", source: "own", headcam: true, placeholder: false });
  });
  it("includes 36 images and keeps the own vendor photo cleared", () => {
    expect(images).toHaveLength(36);
    expect(pageImages["page-vendors"].source).toBe("own");
    expect(pageImages["page-vendors"].cleared).toBe(true);
    expect(images.every(image => image.cleared === (image.source !== "unknown"))).toBe(true);
  });
});