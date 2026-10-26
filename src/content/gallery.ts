export type GalleryItem = {
  src: string; alt: string;
  setting: "home" | "workplace" | "lab" | "mixed";
  source: "third-party" | "own";
  cleared: boolean; // true only after we confirm we own or licensed it
};
export const galleryItems: GalleryItem[] = [
  { src: "/media/dome/01-headcam-gopro-kitchen.webp", alt: "Head-mounted camera rig used for first-person recording", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/02-pov-object-handling-grid.webp", alt: "First-person views of a hand handling objects", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/03-hand-tracking-fisheye.webp", alt: "Fisheye first-person view with hand tracking overlays", setting: "lab", source: "third-party", cleared: false },
  { src: "/media/dome/04-headcam-team-object-task.webp", alt: "Team wearing head-mounted cameras during an object task", setting: "workplace", source: "third-party", cleared: false },
  { src: "/media/dome/05-headcam-assembly-robot-lab.webp", alt: "Worker with a head-mounted camera on an assembly line, and a robotics lab", setting: "workplace", source: "third-party", cleared: false },
  { src: "/media/dome/06-pov-dishwashing.webp", alt: "First-person view of washing dishes", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/07-egocentric-camera-and-view.webp", alt: "Egocentric camera setup and the view it records", setting: "lab", source: "third-party", cleared: false },
  { src: "/media/dome/08-third-vs-first-person.webp", alt: "Third-person and first-person views of the same task", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/09-headcam-rig-monitor.webp", alt: "Head-mounted capture rig with live preview on a monitor", setting: "lab", source: "third-party", cleared: false },
  { src: "/media/dome/10-humanoid-folding-towel.webp", alt: "Humanoid robot folding a towel", setting: "lab", source: "third-party", cleared: false },
  { src: "/media/dome/11-pov-cooking.webp", alt: "First-person view of food preparation", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/12-ego-exo-comparison.webp", alt: "First-person and third-person views side by side", setting: "home", source: "third-party", cleared: false },
  { src: "/media/dome/13-egovid-mosaic.webp", alt: "Animated mosaic of first-person video clips", setting: "mixed", source: "third-party", cleared: false },
];