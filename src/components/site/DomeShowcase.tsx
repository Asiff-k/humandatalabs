import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { galleryItems, type GalleryItem } from "@/content/gallery";
import { mountDomeAfterLoad, galleryPlaceholder } from "@/lib/gallery";
import { cn } from "@/lib/utils";

const DomeGallery = lazy(() => import("@/components/vendor/dome-gallery"));

function useMedia(query: string) {
  const [matches, setMatches] = useState<boolean | null>(null);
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
  const mediaReady = fine !== null && narrow !== null;
  const desktopMount = mountDomeAfterLoad(fine === true, narrow === true);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mounted) return;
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
      image.onload = () => {
        if (!cancelled) setItems((current) => current.map((entry, i) => i === index ? item : entry));
      };
      image.onerror = () => { /* The fallback is already installed. */ };
      image.src = item.src;
      return image;
    });
    return () => {
      cancelled = true;
      probes.forEach((image) => { image.onload = null; image.onerror = null; });
    };
  }, [mounted]);

  useEffect(() => {
    if (!mediaReady || mounted) return;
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
    if (desktopMount) {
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
  }, [mediaReady, desktopMount, mounted]);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => { document.body.classList.remove("dg-scroll-lock"); }, []);

  useEffect(() => {
    const el = slot.current;
    if (!el || !mounted) return;
    // Preserve the upstream module while describing its decorative tile images.
    const describeImages = () => el.querySelectorAll("img").forEach((image) => {
      if (!image.getAttribute("width")) image.setAttribute("width", "800");
      if (!image.getAttribute("height")) image.setAttribute("height", "800");
      if (!image.alt.trim()) image.setAttribute("aria-hidden", "true");
    });
    describeImages();
    const observer = new MutationObserver(describeImages);
    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <>
      <div className="dome-hold">
        <div ref={slot} className={cn("dome-slot", mounted && !inView && "dome-slot-offscreen")} data-cursor="Drag">
          {mounted && items.length > 0 ? (
            <Suspense fallback={<div className="dome-loading" role="status" aria-label="Loading gallery" />}>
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
          ) : <div className="dome-loading" role="status" aria-label="Loading gallery" />}
        </div>
        <ul className="sr-only">{galleryItems.map(item => <li key={item.src}>{item.alt}</li>)}</ul>
      </div>
      <p className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">Drag in any direction to explore. Click an image to open it.</p>
    </>
  );
}