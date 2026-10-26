import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { videoPath } from "@/content/videos";
import { PlaceholderPill } from "./Placeholder";
import { cn } from "@/lib/utils";

/** Probe an image after mount; null while unknown. */
export function useImageExists(src: string) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    const img = new Image();
    img.onload = () => live && setOk(true);
    img.onerror = () => live && setOk(false);
    img.src = src;
    return () => { live = false; };
  }, [src]);
  return ok;
}

export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

/** Plays a video only while >=25% visible and the tab is visible. */
function useViewportPlayback(ref: React.RefObject<HTMLVideoElement | null>, enabled: boolean, observe = true) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!enabled) { v.pause(); return; }
    let inView = !observe;
    const sync = () => (inView && !document.hidden ? v.play().catch(() => {}) : v.pause());
    const io = observe ? new IntersectionObserver(([e]) => { inView = !!e?.isIntersecting; sync(); }, { threshold: 0.25 }) : null;
    io?.observe(v);
    document.addEventListener("visibilitychange", sync);
    if (!observe) sync();
    return () => { io?.disconnect(); document.removeEventListener("visibilitychange", sync); v.pause(); };
  }, [ref, enabled, observe]);
}

export function VideoPlaceholder({ label, showPill = true, className }: { label: string; showPill?: boolean; className?: string | undefined }) {
  return (
    <div role="img" aria-label={`Placeholder preview for ${label}`} className={cn("relative h-full w-full overflow-hidden bg-media", className)}>
      <div className="media-grid absolute inset-0" />
      <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full glow-teal" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary-foreground/10">
          <Play className="ml-0.5 h-4 w-4 fill-primary-foreground text-primary-foreground" aria-hidden="true" />
        </span>
      </div>
      {showPill && <PlaceholderPill onDark className="absolute bottom-3 right-3 bg-navy/60" />}
    </div>
  );
}

/** Card / phone clip: preload none, poster, webm then mp4, viewport-gated playback. */
export function VideoClip({ slug, label, className, placeholder = true }: { slug: string; label: string; className?: string; placeholder?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const p = videoPath(slug);
  const exists = useImageExists(p.poster);
  const reduce = useReducedMotion();
  useViewportPlayback(ref, exists === true && !reduce);
  if (exists !== true) return <VideoPlaceholder label={label} showPill={placeholder && exists === false} className={className} />;
  if (reduce) return <img src={p.poster} alt={label} loading="lazy" className={cn("h-full w-full object-cover", className)} />;
  return (
    <video ref={ref} className={cn("h-full w-full object-cover", className)} poster={p.poster} muted loop playsInline preload="none" aria-label={label}>
      <source src={p.webm} type="video/webm" />
      <source src={p.mp4} type="video/mp4" />
    </video>
  );
}

/** Hero background wall: the only eager video. Falls back to a panning mosaic. */
export function HeroWall({ slug }: { slug: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const p = videoPath(slug);
  const exists = useImageExists(p.poster);
  const reduce = useReducedMotion();
  useViewportPlayback(ref, exists === true && !reduce, false);
  if (exists !== true) {
    return (
      <div className="hero-mosaic absolute inset-0 overflow-hidden opacity-35" aria-hidden="true">
        <div className="hero-mosaic-track grid grid-cols-4 grid-rows-3 gap-4 p-4">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="hero-tile rounded-2xl" style={{ animationDelay: `${i * -0.7}s` }} />
          ))}
        </div>
      </div>
    );
  }
  if (reduce) return <img src={p.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />;
  return (
    <video ref={ref} className="absolute inset-0 h-full w-full object-cover opacity-35" poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
      <source src={p.webm} type="video/webm" />
      <source src={p.mp4} type="video/mp4" />
    </video>
  );
}
