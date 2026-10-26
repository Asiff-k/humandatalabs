export type VideoSource = "own" | "stock";
export type VideoItem = { slug: string; task: string; category: string; source: VideoSource; headcam: boolean; placeholder: boolean };
export const videoPath = (slug: string) => ({ webm: `/media/video/${slug}.webm`, mp4: `/media/video/${slug}.mp4`, poster: `/media/video/${slug}.jpg` });
const row1: VideoItem[] = [
  {
    "slug": "v-machine-press",
    "task": "Operating a machine press",
    "category": "Manufacturing and fabrication",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-slicing-veg",
    "task": "Slicing cucumber",
    "category": "Homes and household tasks",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-kitchen-prep",
    "task": "Chopping peppers",
    "category": "Restaurants and commercial kitchens",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-soldering",
    "task": "Soldering a circuit board",
    "category": "Manufacturing and fabrication",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-laundry-folding",
    "task": "Folding towels",
    "category": "Homes and household tasks",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-latte-art",
    "task": "Pouring latte art",
    "category": "Hotels and hospitality",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-retail-picking",
    "task": "Picking drinks from a fridge",
    "category": "Retail and commerce",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-mitre-saw",
    "task": "Cutting with a mitre saw",
    "category": "Carpentry and woodworking",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-home-dishwashing",
    "task": "Washing dishes",
    "category": "Homes and household tasks",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-panel-wiring",
    "task": "Wiring a machine panel",
    "category": "Plumbing, HVAC and electrical",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-avocado",
    "task": "Halving an avocado",
    "category": "Homes and household tasks",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-engine-service",
    "task": "Servicing an engine part",
    "category": "Automotive services and repair",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-unboxing",
    "task": "Unboxing a delivery",
    "category": "Warehousing and logistics",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  }
];
const row2: VideoItem[] = [
  {
    "slug": "v-home-cooking",
    "task": "Cooking at home",
    "category": "Homes and household tasks",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-tamping",
    "task": "Tamping espresso",
    "category": "Hotels and hospitality",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-machine-dial",
    "task": "Setting a machine dial",
    "category": "Manufacturing and fabrication",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-board-inspection",
    "task": "Inspecting a circuit board",
    "category": "Manufacturing and fabrication",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-dishwashing-gloves",
    "task": "Washing up with gloves",
    "category": "Homes and household tasks",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-stir-fry",
    "task": "Stirring a pan",
    "category": "Restaurants and commercial kitchens",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-laundry-sorting",
    "task": "Folding clothes",
    "category": "Homes and household tasks",
    "source": "own",
    "headcam": true,
    "placeholder": false
  },
  {
    "slug": "v-drilling",
    "task": "Driving screws",
    "category": "Manufacturing and fabrication",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-omelette",
    "task": "Pouring eggs into a pan",
    "category": "Homes and household tasks",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-coil-winding",
    "task": "Winding wire",
    "category": "Plumbing, HVAC and electrical",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-cable-packing",
    "task": "Packing away a charger",
    "category": "Homes and household tasks",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-coffee-dosing",
    "task": "Dosing ground coffee",
    "category": "Hotels and hospitality",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  },
  {
    "slug": "v-heat-tool",
    "task": "Heat-sealing a part",
    "category": "Manufacturing and fabrication",
    "source": "stock",
    "headcam": false,
    "placeholder": false
  }
];
export const videoRows: VideoItem[][] = [row1, row2];
export const videos: VideoItem[] = [...row1, ...row2];
export const heroWall = { slug: "hero-wall" };
export const heroPhone: VideoItem = { slug: "v-phone-press", task: "Operating a machine press", category: "Manufacturing and fabrication", source: "own", headcam: true, placeholder: false };
export const shortCategory = (category: string) => category.split(/,| and /)[0]?.trim() ?? category;
export function videoCredits(_items: VideoItem[]): string {
  return "Clips marked Stock are licensed stock footage used for illustration. Full project footage is shared with clients under NDA.";
}
