import image01 from "@/assets/dome/01-headcam-gopro-kitchen.webp.asset.json";
import image02 from "@/assets/dome/02-pov-object-handling-grid.webp.asset.json";
import image03 from "@/assets/dome/03-hand-tracking-fisheye.webp.asset.json";
import image04 from "@/assets/dome/04-headcam-team-object-task.webp.asset.json";
import image05 from "@/assets/dome/05-headcam-assembly-robot-lab.webp.asset.json";
import image06 from "@/assets/dome/06-pov-dishwashing.webp.asset.json";
import image07 from "@/assets/dome/07-egocentric-camera-and-view.webp.asset.json";
import image08 from "@/assets/dome/08-third-vs-first-person.webp.asset.json";
import image09 from "@/assets/dome/09-headcam-rig-monitor.webp.asset.json";
import image10 from "@/assets/dome/10-humanoid-folding-towel.webp.asset.json";
import image11 from "@/assets/dome/11-pov-cooking.webp.asset.json";
import image12 from "@/assets/dome/12-ego-exo-comparison.webp.asset.json";
import image13 from "@/assets/dome/13-egovid-mosaic.webp.asset.json";

export type GalleryItem = {
  src: string; alt: string;
  setting: "home" | "workplace" | "lab" | "mixed";
  source: "third-party" | "own";
  cleared: boolean; // true only after we confirm we own or licensed it
};
export const galleryItems: GalleryItem[] = [
  { src: image01.url, alt: "Head-mounted camera rig used for first-person recording", setting: "home", source: "third-party", cleared: false },
  { src: image02.url, alt: "First-person views of a hand handling objects", setting: "home", source: "third-party", cleared: false },
  { src: image03.url, alt: "Fisheye first-person view with hand tracking overlays", setting: "lab", source: "third-party", cleared: false },
  { src: image04.url, alt: "Team wearing head-mounted cameras during an object task", setting: "workplace", source: "third-party", cleared: false },
  { src: image05.url, alt: "Worker with a head-mounted camera on an assembly line, and a robotics lab", setting: "workplace", source: "third-party", cleared: false },
  { src: image06.url, alt: "First-person view of washing dishes", setting: "home", source: "third-party", cleared: false },
  { src: image07.url, alt: "Egocentric camera setup and the view it records", setting: "lab", source: "third-party", cleared: false },
  { src: image08.url, alt: "Third-person and first-person views of the same task", setting: "home", source: "third-party", cleared: false },
  { src: image09.url, alt: "Head-mounted capture rig with live preview on a monitor", setting: "lab", source: "third-party", cleared: false },
  { src: image10.url, alt: "Humanoid robot folding a towel", setting: "lab", source: "third-party", cleared: false },
  { src: image11.url, alt: "First-person view of food preparation", setting: "home", source: "third-party", cleared: false },
  { src: image12.url, alt: "First-person and third-person views side by side", setting: "home", source: "third-party", cleared: false },
  { src: image13.url, alt: "Animated mosaic of first-person video clips", setting: "mixed", source: "third-party", cleared: false },
];