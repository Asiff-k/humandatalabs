import type { SiteImage } from "@/content/images";

export function SitePhoto({ image, priority = false, className }: { image: SiteImage; priority?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <img src={image.src} srcSet={priority ? `${image.src.replace(".webp", "-480.webp")} 480w, ${image.src.replace(".webp", "-960.webp")} 960w, ${image.src} ${image.width}w` : undefined} sizes={priority ? "(max-width: 1023px) calc(100vw - 48px), 480px" : undefined} alt={image.alt} width={image.width} height={image.height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} className="aspect-[3/2] w-full rounded-2xl object-cover" />
      {image.credit !== "none" && image.credit !== "unknown" && <figcaption className="mt-2 text-xs text-muted-foreground">Photo: {image.credit} / {image.source}</figcaption>}
    </figure>
  );
}
