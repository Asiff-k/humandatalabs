import {
  Bath, Building2, Car, ChefHat, Hammer, Factory, Warehouse, ShoppingBag, SprayCan, Wheat, Hotel, Sprout, PartyPopper, Scissors,
  type LucideIcon,
} from "lucide-react";

export type Category = { name: string; icon: LucideIcon; slug: string; keywords: string[]; tasks: string };

export const categories: Category[] = [
  { name: "Automotive services and repair", icon: Car, slug: "automotive", keywords: ["tire", "tyre", "oil", "brake", "engine", "car", "garage", "mechanic"], tasks: "tire service, oil change" },
  { name: "Plumbing, HVAC and electrical", icon: Bath, slug: "plumbing-hvac-electrical", keywords: ["pipe", "plumb", "hvac", "duct", "wiring", "outlet", "electric", "panel"], tasks: "pipe fitting, electrical wiring" },
  { name: "Construction", icon: Building2, slug: "construction", keywords: ["brick", "concrete", "scaffold", "drywall", "tiling", "rebar"], tasks: "bricklaying, tiling" },
  { name: "Restaurants and commercial kitchens", icon: ChefHat, slug: "restaurants", keywords: ["kitchen", "chef", "cook", "chop", "dish", "restaurant", "fry", "bake"], tasks: "food prep, dishwashing" },
  { name: "Carpentry and woodworking", icon: Hammer, slug: "carpentry", keywords: ["wood", "saw", "sand", "furniture", "joinery", "cabinet"], tasks: "joinery, cabinet assembly" },
  { name: "Manufacturing and fabrication", icon: Factory, slug: "manufacturing", keywords: ["assembly", "machine", "weld", "cnc", "sewing", "garment", "factory", "solder", "grind"], tasks: "assembly, machine tending" },
  { name: "Warehousing and logistics", icon: Warehouse, slug: "warehousing", keywords: ["pick", "pack", "pallet", "forklift", "sort", "parcel", "warehouse"], tasks: "order picking, packing" },
  { name: "Retail and commerce", icon: ShoppingBag, slug: "retail", keywords: ["shelf", "restock", "checkout", "store", "cashier"], tasks: "restocking, checkout" },
  { name: "Commercial cleaning and janitorial", icon: SprayCan, slug: "cleaning", keywords: ["clean", "mop", "wipe", "vacuum", "janitor"], tasks: "floor cleaning, surface care" },
  { name: "Food and beverage production", icon: Wheat, slug: "food-production", keywords: ["bottling", "bakery", "brewing", "processing"], tasks: "bottling, food processing" },
  { name: "Hotels and hospitality", icon: Hotel, slug: "hotels", keywords: ["housekeeping", "bed", "hotel", "barista", "bar"], tasks: "housekeeping, drink preparation" },
  { name: "Agriculture and landscaping", icon: Sprout, slug: "agriculture", keywords: ["harvest", "farm", "garden", "landscaping", "mow", "prune"], tasks: "harvesting, pruning" },
  { name: "Event venues", icon: PartyPopper, slug: "events", keywords: ["stage", "event", "venue", "rigging", "catering"], tasks: "stage rigging, catering" },
  { name: "Salon, spa and pet services", icon: Scissors, slug: "salon-spa-pet", keywords: ["hair", "nail", "salon", "spa", "grooming", "pet"], tasks: "hair styling, pet grooming" },
];

export const categoryNames = categories.map((c) => c.name);

export function matchTask(task: string): { kind: "home" | "unknown"; category?: undefined } | { kind: "matched"; category: Category } {
  const text = task.toLowerCase();
  if (/\b(home|house|bedroom|household|laundry|chores)\b|\bmy kitchen\b|\bliving room\b/.test(text)) return { kind: "home" };
  // More specific words beat generic prefixes, e.g. bakery before bake and barista before bar.
  const matches = categories.flatMap(category => category.keywords.filter(word => new RegExp(`\\b${word}`, "i").test(text)).map(word => ({ category, word })));
  matches.sort((a, b) => b.word.length - a.word.length);
  const match = matches[0];
  return match ? { kind: "matched", category: match.category } : { kind: "unknown" };
}

export const categoryFromSlug = (slug: string) => categories.find(category => category.slug === slug);
