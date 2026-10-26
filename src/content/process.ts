export type ProcessExample = { placeholder: boolean; categories: string[]; regions: string[]; partners: string[]; samples: string[]; folder: string; clips: string[]; useCase: string };

// Illustrative interface values, not actual partners, clips or delivery records.
export const processExample: ProcessExample = {
  placeholder: true,
  categories: ["Automotive services", "Warehousing"],
  regions: ["Asia", "Latin America"],
  partners: ["Partner, Latin America", "Partner, Asia", "Partner, Africa"],
  samples: ["Tool handling", "Workplace task", "Hands in frame"],
  folder: "automotive/tire-service/",
  clips: ["Tool setup", "Tire removal", "Tire fitting"],
  useCase: "Robot manipulation",
};