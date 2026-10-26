import {
  Bath, Building2, Car, ChefHat, Hammer, Factory, Warehouse, ShoppingBag, SprayCan, Wheat, Hotel, Sprout, PartyPopper, Scissors, House,
  type LucideIcon,
} from "lucide-react";

export type Category = { name: string; icon: LucideIcon; tasks?: string };

export const categories: Category[] = [
  { name: "Homes and household tasks", icon: House, tasks: "cooking, dishwashing, laundry folding, cleaning, tidying" },
  { name: "Plumbing, HVAC and electrical", icon: Bath },
  { name: "Construction", icon: Building2 },
  { name: "Automotive services and repair", icon: Car },
  { name: "Restaurants and commercial kitchens", icon: ChefHat },
  { name: "Carpentry and woodworking", icon: Hammer },
  { name: "Manufacturing and fabrication", icon: Factory },
  { name: "Warehousing and logistics", icon: Warehouse },
  { name: "Retail and commerce", icon: ShoppingBag },
  { name: "Commercial cleaning and janitorial", icon: SprayCan },
  { name: "Food and beverage production", icon: Wheat },
  { name: "Hotels and hospitality", icon: Hotel },
  { name: "Agriculture and landscaping", icon: Sprout },
  { name: "Event venues", icon: PartyPopper },
  { name: "Salon, spa and pet services", icon: Scissors },
];

export const categoryNames = categories.map((c) => c.name);
