export type VideoSource = "egocentric-10k" | "mixkit" | "pexels" | "own";

export type VideoItem = {
  slug: string;
  task: string;
  category: string;
  source: VideoSource;
  headcam: boolean;
  placeholder: boolean;
};

export const videoPath = (slug: string) => ({
  webm: `/media/video/${slug}.webm`,
  mp4: `/media/video/${slug}.mp4`,
  poster: `/media/video/${slug}.jpg`,
});

const v = (slug: string, task: string, category: string, source: VideoSource, headcam: boolean): VideoItem => ({
  slug, task, category, source, headcam, placeholder: true,
});

export const videos: VideoItem[] = [
  v("01-assembly", "Small-part assembly", "Manufacturing and fabrication", "egocentric-10k", true),
  v("02-fastening", "Fastening with a power tool", "Manufacturing and fabrication", "egocentric-10k", true),
  v("03-machine-tending", "Machine tending", "Manufacturing and fabrication", "egocentric-10k", true),
  v("04-packing", "Packing and sealing boxes", "Warehousing and logistics", "egocentric-10k", true),
  v("05-bin-picking", "Picking parts from bins", "Warehousing and logistics", "egocentric-10k", true),
  v("06-inspection", "Quality inspection", "Manufacturing and fabrication", "egocentric-10k", true),
  v("07-sewing", "Garment sewing", "Manufacturing and fabrication", "egocentric-10k", true),
  v("08-fabrication", "Cutting and grinding", "Manufacturing and fabrication", "egocentric-10k", true),
  v("09-kitchen-prep", "Commercial kitchen prep", "Restaurants and commercial kitchens", "mixkit", false),
  v("10-auto-repair", "Vehicle repair", "Automotive services and repair", "mixkit", false),
  v("11-barista", "Drink preparation", "Hotels and hospitality", "mixkit", false),
  v("12-carpentry", "Woodworking", "Carpentry and woodworking", "mixkit", false),
  v("13-electrical", "Electrical wiring", "Plumbing, HVAC and electrical", "mixkit", false),
  v("14-cleaning", "Commercial floor cleaning", "Commercial cleaning and janitorial", "mixkit", false),
  v("15-home-cooking", "Home cooking", "Homes and household tasks", "own", true),
  v("16-home-dishwashing", "Dishwashing at home", "Homes and household tasks", "own", true),
  v("17-laundry-folding", "Laundry folding", "Homes and household tasks", "own", true),
];

export const heroWall = { slug: "hero-wall" };
export const heroPhone = videos[0];

/** Short category label for the REC chip, e.g. "Manufacturing". */
export const shortCategory = (c: string) => c.split(/,| and /)[0]!.trim();

/** Visible credit line built only from non-placeholder items. Empty string hides it. */
export function videoCredits(items: VideoItem[]): string {
  const used = new Set(items.filter((i) => !i.placeholder).map((i) => i.source));
  if (used.size === 0) return "";
  const parts: string[] = [];
  if (used.has("egocentric-10k")) parts.push("Egocentric-10K by Build AI (Apache-2.0)");
  const stock = [used.has("mixkit") && "Mixkit", used.has("pexels") && "Pexels"].filter(Boolean) as string[];
  if (stock.length) parts.push(`${stock.join(" and ")} licensed stock`);
  const lead = parts.length ? `Example footage: ${parts.join(", ")}. ` : "";
  return `${lead}HumanData Labs project footage is shared with clients under NDA.`;
}
