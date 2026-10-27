import { describe, expect, it } from "vitest";
import { blendVelocity, wrapTrack } from "@/lib/motion";
import { arcPoint, mapArcs, mapHub, seededDots } from "@/lib/map-motion";

describe("footage motion", () => {
  it("wraps either direction at the same duplicated cycle", () => {
    expect(wrapTrack(1020, 1000)).toBe(20);
    expect(wrapTrack(-20, 1000)).toBe(980);
    expect(wrapTrack(1000, 1000)).toBe(0);
  });
  it("blends release momentum into auto speed within one second", () => {
    expect(Math.abs(blendVelocity(1000, 70, 1) - 70)).toBeLessThan(3);
    expect(blendVelocity(-1000, -70, 1)).toBeLessThan(-70);
  });
  it("stops auto movement for a zero target", () => {
    expect(blendVelocity(0, 0, .016)).toBe(0);
  });
});
describe("map motion", () => {
  it("routes nine packets from the unnamed hub to all three regions", () => {
    expect(mapArcs).toHaveLength(9);
    for (const region of ["Asia", "Africa", "Latin America"]) expect(mapArcs.filter((arc) => arc.region === region)).toHaveLength(3);
    for (const arc of mapArcs) {
      expect(arcPoint(arc, 0)).toEqual(mapHub);
      expect(arcPoint(arc, 1)).toEqual(arc.end);
    }
  });
  it("keeps arcs and node ripple extents inside the mobile frame", () => {
    for (const arc of mapArcs) {
      for (let step = 0; step <= 100; step++) {
        const p = arcPoint(arc, step / 100);
        expect(p.x).toBeGreaterThan(150 + 4); expect(p.x).toBeLessThan(810 - 4);
        expect(p.y).toBeGreaterThan(60 + 4); expect(p.y).toBeLessThan(335 - 4);
      }
      expect(arc.end.y + 22).toBeLessThan(335);
      expect(arc.end.x - 22).toBeGreaterThan(150);
    }
  });
  it("selects exactly forty reproducible twinkle dots, not the whole map", () => {
    expect(seededDots(40, 1000).size).toBe(40);
    expect([...seededDots(40, 1000)]).toEqual([...seededDots(40, 1000)]);
  });
});
