import { Box, Brush, Car, ChefHat, Cog, Droplets, Flame, Package, Plug, ShoppingBasket, Sofa, Utensils, Wrench, type LucideIcon } from "lucide-react";

export type Sample = {
  id: string;
  task: string;
  category: string;
  icon: LucideIcon;
  src?: string;
  poster?: string;
  placeholder: boolean;
};

const s = (id: string, task: string, category: string, icon: LucideIcon): Sample => ({ id, task, category, icon, placeholder: true });

export const samples: Sample[] = [
  s("t1", "Pipe fitting", "Plumbing and HVAC", Wrench),
  s("t2", "Wiring outlets", "Electrical", Plug),
  s("t3", "Tire service", "Automotive services", Car),
  s("t4", "Oil change", "Automotive services", Droplets),
  s("t5", "Food preparation", "Commercial kitchens", ChefHat),
  s("t6", "Dishwashing", "Commercial kitchens", Utensils),
  s("t7", "Shelf restocking", "Retail and commerce", ShoppingBasket),
  s("t8", "Order picking", "Warehousing and logistics", Package),
  s("t9", "Palletizing", "Warehousing and logistics", Box),
  s("t10", "Machine tending", "Manufacturing", Cog),
  s("t11", "Welding", "Fabrication", Flame),
  s("t12", "Furniture assembly", "Carpentry and woodworking", Sofa),
  s("t13", "Floor cleaning", "Commercial cleaning", Brush),
];
