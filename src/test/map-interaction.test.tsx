import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { WorldMap } from "@/components/site/Illustrations";
function MapHarness() {
  const [region, setRegion] = useState<string | null>(null);
  return <WorldMap activeRegion={region} onRegionChange={setRegion} />;
}
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  Object.defineProperty(SVGElement.prototype, "getTotalLength", { configurable: true, value: () => 100 });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe("region selection", () => {
  it("Enter selects Asia and Space clears it", () => {
    render(<MapHarness />);
    const region = screen.getByRole("button", { name: "Asia: Partner coverage across Asia." });
    fireEvent.keyDown(region, { key: "Enter" });
    expect(screen.getByRole("tooltip").textContent).toContain("Partner coverage across Asia.");
    fireEvent.keyDown(region, { key: " " });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
  it("tap selects a region and tap elsewhere clears it", () => {
    render(<MapHarness />);
    fireEvent.click(screen.getByRole("button", { name: /^Africa:/ }));
    expect(screen.getByRole("tooltip").textContent).toContain("Regional partners with access to commercial and industrial sites.");
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});
