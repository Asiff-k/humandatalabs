export type Region = {
  name: string;
  text: string;
  /** glow center (lon, lat) and radius in map px */
  center: [number, number];
  r: number;
  /** a few illustrative nodes inside the region (lon, lat); not real locations */
  nodes: [number, number][];
};

export const regions: Region[] = [
  { name: "Asia", text: "Partner coverage across Asia.", center: [95, 20], r: 150, nodes: [[78, 22], [100, 15], [112, 0]] },
  { name: "Africa", text: "Regional partners with access to commercial and industrial sites.", center: [20, 5], r: 130, nodes: [[5, 10], [32, 2], [25, -15]] },
  { name: "Latin America", text: "Collection teams working in a range of workplace categories.", center: [-65, -5], r: 130, nodes: [[-95, 20], [-55, -10], [-65, -28]] },
];

/** Illustrative peer connections between region clusters, with no central location. */
export const regionConnections = [
  { from: "Asia", to: "Africa" },
  { from: "Africa", to: "Latin America" },
  { from: "Latin America", to: "Asia" },
];
