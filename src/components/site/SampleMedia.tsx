import { useEffect, useRef } from "react";
import {
  Box, ChefHat, Flame, Hammer, Package, Play, ScanBarcode, Scissors, Shirt, ShoppingBasket, Sparkles, Utensils, Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Sample } from "@/content/samples";
import { PlaceholderPill } from "./Placeholder";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "chef-hat": ChefHat, shirt: Shirt, package: Package, "shopping-basket": ShoppingBasket, scissors: Scissors,
  flame: Flame, sparkles: Sparkles, wrench: Wrench, box: Box, "scan-barcode": ScanBarcode, hammer: Hammer, utensils: Utensils,
};

export function SampleMedia({ sample, className, showPill = true }: { sample: Sample; className?: string; showPill?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [sample.src]);

  if (sample.src) {
    return (
      <video
        ref={ref}
        className={cn("h-full w-full object-cover", className)}
        src={sample.src}
        poster={sample.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`POV sample: ${sample.task}`}
      />
    );
  }
  const Icon = icons[sample.icon] ?? Play;
  return (
    <div role="img" aria-label={`Placeholder preview for ${sample.task}`} className={cn("relative h-full w-full overflow-hidden bg-media", className)}>
      <div className="media-grid absolute inset-0" />
      <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full glow-teal" />
      <Icon className="absolute left-4 bottom-4 h-5 w-5 text-teal" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur">
          <Play className="ml-0.5 h-5 w-5 fill-primary-foreground text-primary-foreground" aria-hidden="true" />
        </span>
      </div>
      {showPill && sample.placeholder && <PlaceholderPill className="absolute right-3 bottom-3" />}
    </div>
  );
}
