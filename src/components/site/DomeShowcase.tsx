import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Box, Grid2X2 } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/content/gallery";
import { defaultGalleryView, galleryPlaceholder, hasReferenceImagery } from "@/lib/gallery";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { pill } from "./pill";
import { cn } from "@/lib/utils";

const DomeGallery = lazy(() => import("@/components/vendor/dome-gallery"));
// Public uploads are indexed by Vite, avoiding expected 404 console noise before upload.
const uploadedImages = import.meta.glob<string>("/public/media/dome/*.webp", { eager: true, query: "?url", import: "default" });

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function DomeShowcase() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const narrow = useMedia("(max-width: 767px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const domeByDefault = defaultGalleryView(fine, narrow, reduce) === "dome";
  const [choice, setChoice] = useState<"dome" | "grid" | null>(null);
  const view = choice ?? (domeByDefault ? "dome" : "grid");
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [opened, setOpened] = useState<GalleryItem | null>(null);
  const slot = useRef<HTMLDivElement>(null);
  const reference = hasReferenceImagery(galleryItems);

  useEffect(() => {
    let cancelled = false;
    const styles = getComputedStyle(document.documentElement);
    const fallback = galleryItems.map((item, index) => ({
      ...item,
      src: galleryPlaceholder(styles.getPropertyValue("--navy").trim(), styles.getPropertyValue("--teal-dark").trim(), styles.getPropertyValue("--primary-foreground").trim(), index),
    }));
    setItems(fallback);
    // Probe with Image after mount. Until each probe succeeds the usable SVG remains.
    const probes = galleryItems.map((item, index) => {
      const image = new Image();
      const exists = Boolean(uploadedImages[`/public${item.src}`]);
      image.onload = () => {
        if (!cancelled && exists) setItems((current) => current.map((entry, i) => i === index ? item : entry));
      };
      image.onerror = () => { /* The fallback is already installed. */ };
      image.src = exists ? item.src : fallback[index]?.src ?? "";
      return image;
    });
    return () => {
      cancelled = true;
      probes.forEach((image) => { image.onload = null; image.onerror = null; });
    };
  }, []);

  useEffect(() => {
    if (view !== "dome" || mounted) return;
    const el = slot.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;
    let observer: IntersectionObserver | undefined;
    const mount = () => setMounted(true);
    const schedule = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(mount, { timeout: 3000 });
      else timer = setTimeout(mount, 200);
    };
    if (domeByDefault) {
      if (document.readyState === "complete") schedule();
      else window.addEventListener("load", schedule, { once: true });
    } else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) { mount(); observer?.disconnect(); }
      }, { rootMargin: "800px 0px" });
      observer.observe(el);
    }
    return () => {
      window.removeEventListener("load", schedule);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
      observer?.disconnect();
    };
  }, [view, domeByDefault, mounted]);

  useEffect(() => {
    const el = slot.current;
    if (!el || view !== "dome") return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => () => { document.body.classList.remove("dg-scroll-lock"); }, [view]);

  return (
    <>
      {view === "dome" ? (
        <div className={cn("dome-hold", domeByDefault && "dome-hold-pinned")}>
          <div ref={slot} className={cn("dome-slot", domeByDefault && "dome-slot-sticky")} data-cursor="Drag" style={{ visibility: inView ? "visible" : "hidden" }}>
            {mounted && items.length > 0 ? (
              <Suspense fallback={<div className="dome-loading" role="status">Loading gallery</div>}>
                <DomeGallery
                  images={items.map(i => ({ src: i.src, full: i.src, alt: i.alt }))}
                  label="First-person data imagery on a 3D dome. Arrow keys turn it, Enter opens the image in front, Escape closes it."
                  fit={0.6}
                  grayscale={false}
                  overlayBlurColor="#F7F9FC"
                  imageBorderRadius="14px"
                  openedImageBorderRadius="20px"
                  openedImageWidth="min(88vw, 880px)"
                  openedImageHeight="min(70vh, 560px)"
                  dragDampening={2}
                  maxVerticalRotationDeg={35}
                  segments={20}
                />
              </Suspense>
            ) : <div className="dome-loading" role="status">Loading gallery</div>}
          </div>
          <ul className="sr-only">{galleryItems.map(item => <li key={item.src}>{item.alt}</li>)}</ul>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {(items.length ? items : galleryItems).map((item, index) => (
            <Button key={galleryItems[index]?.src} variant="ghost" className="gallery-tile h-auto min-w-0 flex-col justify-start gap-0 overflow-hidden whitespace-normal rounded-2xl border border-border bg-card p-0 text-left shadow-soft" onClick={() => setOpened(item)} aria-label={`Open ${item.alt}`}>
              {items.length ? <img src={item.src} alt={item.alt} loading="lazy" className="aspect-square w-full shrink-0 object-cover" /> : <div className="aspect-square w-full shrink-0 bg-media" />}
              <span className="w-full px-3 py-3 text-xs font-normal leading-relaxed text-muted-foreground">{item.alt}</span>
            </Button>
          ))}
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button variant="outline" className={pill({ variant: "secondary" })} onClick={() => setChoice(view === "dome" ? "grid" : "dome")} aria-pressed={view === "dome"}>
          {view === "dome" ? <Grid2X2 aria-hidden="true" /> : <Box aria-hidden="true" />}
          {view === "dome" ? "Hide the 3D dome" : "View as a 3D dome"}
        </Button>
        {view === "dome" && <p className="max-w-xl font-mono text-xs leading-relaxed text-muted-foreground">Drag in any direction or use the arrow keys. Click or press Enter to open an image.</p>}
      </div>
      {reference && <p className="mt-5 text-sm text-muted-foreground">Reference imagery for layout only. Replaced with HumanData Labs footage before launch.</p>}
      <Dialog open={Boolean(opened)} onOpenChange={open => { if (!open) setOpened(null); }}>
        <DialogContent className="w-[90vw] max-w-[960px] rounded-2xl p-5">
          <DialogTitle className="sr-only">{opened?.alt ?? "Gallery image"}</DialogTitle>
          <DialogDescription className="pr-8 text-sm">{opened?.alt}</DialogDescription>
          {opened && <img src={opened.src} alt={opened.alt} className="max-h-[70svh] w-full rounded-xl object-contain" />}
        </DialogContent>
      </Dialog>
    </>
  );
}