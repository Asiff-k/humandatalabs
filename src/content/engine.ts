import {
  Camera,
  Database,
  FolderTree,
  PackageCheck,
  ScanSearch,
  ShieldCheck,
  Video,
  type LucideIcon,
} from "lucide-react";

export type PipelineStage = { title: string; text: string; icon: LucideIcon };
export type EngineLayer = {
  label: string;
  title: string;
  text: string;
  points: string[];
  icon: LucideIcon;
};

export const tickerCopy = {
  eyebrow: "Tasks and environments we can scope",
  note: "Examples of collection types, not current locations.",
};

export const tickerItems = [
  "Home kitchens",
  "Dishwashing",
  "Laundry folding",
  "Woodworking shops",
  "Warehouse picking",
  "Packing stations",
  "Vehicle repair",
  "Electrical work",
  "Plumbing repair",
  "Restaurant kitchens",
  "Retail shelving",
  "Hotel housekeeping",
  "Household cleaning",
  "Assembly benches",
  "Food preparation",
  "Gardening and landscaping",
];

export const engineCopy = {
  eyebrow: "How the work is layered",
  title: "Collect. Verify. Deliver.",
  text: "Three layers, each with its own checks, so the footage you receive matches the brief you agreed.",
  diagramLabel: "Three stacked layers: Collect at the base, Verify above it and Deliver on top.",
};

/** Ordered from the base layer up. */
export const engineLayers: EngineLayer[] = [
  {
    label: "Layer 01",
    title: "Collect",
    text: "Egocentric and task-based video collection.",
    points: [
      "Head-mounted first-person capture",
      "Real tasks in homes and workplaces",
      "Collection scoped to your task list",
    ],
    icon: Video,
  },
  {
    label: "Layer 02",
    title: "Verify",
    text: "Quality control, consent and specification checks.",
    points: [
      "Household or workplace permission",
      "Participant consent before recording",
      "Footage checked against the project spec",
    ],
    icon: ShieldCheck,
  },
  {
    label: "Layer 03",
    title: "Deliver",
    text: "Organised datasets prepared for AI training.",
    points: [
      "Consistent structure and naming",
      "Clips sorted by task and category",
      "Pilot batch before any scale-up",
    ],
    icon: Database,
  },
];

export const pipelineCopy = {
  eyebrow: "Pipeline",
  title: "From head-mounted capture to delivered dataset",
  subtitle: "Every clip moves through the same four stages before it reaches your team.",
};

export const pipelineStages: PipelineStage[] = [
  {
    title: "Capture",
    text: "Head-mounted, first-person recording of real tasks, with permission and consent in place.",
    icon: Camera,
  },
  {
    title: "Quality check",
    text: "Footage is reviewed for framing, hand visibility, stability and task completeness.",
    icon: ScanSearch,
  },
  {
    title: "Organise",
    text: "Clips are sorted by task and category, named consistently and packaged to your spec.",
    icon: FolderTree,
  },
  {
    title: "Deliver",
    text: "Reviewed, organised footage delivered in the agreed format and structure.",
    icon: PackageCheck,
  },
];

export const scopeCta = {
  eyebrow: "Start a project",
  title: "Tell us what you're training. We'll scope the collection.",
  sub: "Share the tasks, environments and delivery format you need. We'll come back with a scoped pilot.",
  primary: "Scope my dataset",
  secondary: "Become our Partner",
};
