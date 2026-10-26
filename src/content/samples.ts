export type SampleCategory =
  | "Kitchen"
  | "Home"
  | "Retail"
  | "Warehouse"
  | "Factory"
  | "Workshop"
  | "Food service";

export const sampleCategories: SampleCategory[] = [
  "Kitchen",
  "Home",
  "Retail",
  "Warehouse",
  "Factory",
  "Workshop",
  "Food service",
];

export type Sample = {
  id: string;
  task: string;
  category: SampleCategory;
  icon: string;
  location: string;
  environment: string;
  duration: string;
  src?: string;
  poster?: string;
  placeholder: boolean;
};

const s = (
  id: string,
  task: string,
  category: SampleCategory,
  icon: string,
  location: string,
  environment: string,
  duration: string,
): Sample => ({ id, task, category, icon, location, environment, duration, placeholder: true });

export const samples: Sample[] = [
  s("HD-0001", "Kitchen prep", "Kitchen", "chef-hat", "City, Country", "Home kitchen", "00:00:30"),
  s("HD-0002", "Laundry folding", "Home", "shirt", "City, Country", "Apartment bedroom", "00:00:30"),
  s("HD-0003", "Warehouse picking", "Warehouse", "package", "City, Country", "Fulfillment warehouse", "00:00:30"),
  s("HD-0004", "Shelf restocking", "Retail", "shopping-basket", "City, Country", "Convenience store", "00:00:30"),
  s("HD-0005", "Garment sewing", "Factory", "scissors", "City, Country", "Garment factory floor", "00:00:30"),
  s("HD-0006", "Street food cooking", "Food service", "flame", "City, Country", "Street food stall", "00:00:30"),
  s("HD-0007", "Home cleaning", "Home", "sparkles", "City, Country", "Family home", "00:00:30"),
  s("HD-0008", "Motorbike repair", "Workshop", "wrench", "City, Country", "Repair workshop", "00:00:30"),
  s("HD-0009", "Packaging line", "Factory", "box", "City, Country", "Packaging facility", "00:00:30"),
  s("HD-0010", "Grocery checkout", "Retail", "scan-barcode", "City, Country", "Grocery store", "00:00:30"),
  s("HD-0011", "Tool use (workshop)", "Workshop", "hammer", "City, Country", "Wood workshop", "00:00:30"),
  s("HD-0012", "Dishwashing", "Kitchen", "utensils", "City, Country", "Restaurant kitchen", "00:00:30"),
];

export const sampleSpec = {
  captureMethod: "Head-mounted smartphone",
  perspective: "First-person (egocentric)",
  resolution: "1920 x 1080",
  frameRate: "30 fps",
  codec: "H.264 MP4",
  audio: "Removed",
  handsVisible: "Yes",
};
