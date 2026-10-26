import type { GalleryItem } from "@/content/gallery";

export function hasReferenceImagery(items: GalleryItem[]) {
  return items.some((item) => !item.cleared);
}

export function defaultGalleryView(fine: boolean, narrow: boolean, reduce: boolean): "dome" | "grid" {
  return fine && !narrow && !reduce ? "dome" : "grid";
}

/** Read the theme in a mounted effect, never during SSR. */
export function galleryPlaceholder(navy: string, teal: string, labelColor: string, index: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><linearGradient id="fill" x2="1" y2="1"><stop stop-color="${navy}"/><stop offset="1" stop-color="${teal}"/></linearGradient><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${labelColor}" stroke-opacity=".09"/></pattern></defs><rect width="800" height="800" fill="url(#fill)"/><rect width="800" height="800" fill="url(#grid)"/><g stroke="${labelColor}" stroke-width="2" fill="none" opacity=".35"><path d="M250 310v-50h50M500 260h50v50M550 490v50h-50M300 540h-50v-50"/><circle cx="400" cy="400" r="65"/><path d="M375 400h50M400 375v50"/></g><text x="400" y="690" text-anchor="middle" fill="${labelColor}" font-family="'JetBrains Mono',monospace" font-size="16">PLACEHOLDER ${String(index + 1).padStart(2, "0")}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}