export type NetworkCountry = {
  name: string;
  /** longitude, latitude */
  lon: number;
  lat: number;
  placeholder: boolean;
};

export const networkCountries: NetworkCountry[] = [
  { name: "Bangladesh", lon: 90.4, lat: 23.7, placeholder: true },
  { name: "Pakistan", lon: 69.3, lat: 30.4, placeholder: true },
  { name: "India", lon: 78.9, lat: 21.0, placeholder: true },
  { name: "Indonesia", lon: 113.9, lat: -2.5, placeholder: true },
  { name: "Brazil", lon: -51.9, lat: -10.2, placeholder: true },
  { name: "Mexico", lon: -102.5, lat: 23.6, placeholder: true },
  { name: "Nigeria", lon: 8.7, lat: 9.1, placeholder: true },
  { name: "Kenya", lon: 37.9, lat: 0.0, placeholder: true },
];

/** Central delivery hub on the map (lon, lat). */
export const networkHub = { lon: 30, lat: 40 };
