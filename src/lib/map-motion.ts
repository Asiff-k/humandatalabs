import { hub, regions } from "@/content/regions";
export type Point = { x: number; y: number };
export const projectMap = ([lon, lat]: [number, number]): Point => ({ x: (lon + 180) * 2.5, y: (80 - lat) * 10 / 3.9 });
export const mapHub = projectMap(hub);
export const mapArcs = regions.flatMap((region) => region.nodes.map((node, index) => {
  const end = projectMap(node);
  const control = { x: (mapHub.x + end.x) / 2, y: Math.max(6, (mapHub.y + end.y) / 2 - Math.max(18, .22 * Math.hypot(end.x - mapHub.x, end.y - mapHub.y))) };
  return { region: region.name, key: `${region.name}-${index}`, end, control, d: `M${mapHub.x} ${mapHub.y} Q${control.x} ${control.y} ${end.x} ${end.y}` };
}));
export function arcPoint(arc: (typeof mapArcs)[number], t: number): Point {
  const u = 1 - t;
  return { x: u * u * mapHub.x + 2 * u * t * arc.control.x + t * t * arc.end.x, y: u * u * mapHub.y + 2 * u * t * arc.control.y + t * t * arc.end.y };
}
export function seededDots(count: number, total: number) {
  let seed = 20261027;
  const selected = new Set<number>();
  while (selected.size < Math.min(count, total)) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    selected.add(seed % total);
  }
  return selected;
}
