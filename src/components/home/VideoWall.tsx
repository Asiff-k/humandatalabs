import { shortCategory, videoCredits, videos, type VideoItem } from "@/content/videos";
import { SectionHeader } from "@/components/site/Reveal";
import { VideoClip } from "@/components/site/VideoMedia";
import { cn } from "@/lib/utils";

function VideoCard({ item }: { item: VideoItem }) {
  return (
    <div className="w-[260px] shrink-0 overflow-hidden rounded-2xl bg-card-dark p-2 md:w-[320px]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <VideoClip slug={item.slug} label={`POV sample: ${item.task}`} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card-dark/80 to-transparent" />
        <span className="glass-dark absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-foreground">
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-rec" aria-hidden="true" />
          REC · {shortCategory(item.category)}
        </span>
        {item.headcam && <span className="absolute right-2.5 top-3 font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/80">Headcam</span>}
      </div>
      <div className="px-2 pb-2 pt-3">
        <h3 className="text-base font-semibold text-primary-foreground">{item.task}</h3>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/55">{item.category}</p>
      </div>
    </div>
  );
}

function Row({ items, reverse }: { items: VideoItem[]; reverse?: boolean }) {
  return (
    <>
      <div className="marquee motion-safe-only overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
        <div className={cn("marquee-track flex w-max gap-5 py-2", reverse && "reverse")}>
          {[...items, ...items].map((v, i) => (
            <div key={`${v.slug}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
              <VideoCard item={v} />
            </div>
          ))}
        </div>
      </div>
      <div className="motion-reduce-only overflow-x-auto px-6 pb-2">
        <div className="flex w-max gap-5 py-2">
          {items.map((v) => <VideoCard key={v.slug} item={v} />)}
        </div>
      </div>
    </>
  );
}

export function VideoWall() {
  const half = Math.ceil(videos.length / 2);
  const credits = videoCredits(videos);
  return (
    <section id="sample-footage" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Sample footage" title="Real work, seen through the worker's eyes" subtitle="Example first-person footage across the home and workplace categories we cover." />
      </div>
      <div className="mt-12 space-y-5">
        <Row items={videos.slice(0, half)} />
        <Row items={videos.slice(half)} reverse />
      </div>
      {credits && <p className="mx-auto mt-6 max-w-6xl px-6 text-xs text-muted-foreground">{credits}</p>}
    </section>
  );
}
