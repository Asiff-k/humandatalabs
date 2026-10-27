import { shortCategory, videoCredits, videos, videoRows, type VideoItem } from "@/content/videos";
import { SectionHeader } from "@/components/site/Reveal";
import { VideoClip } from "@/components/site/VideoMedia";
import { useFootageTrack } from "@/hooks/use-footage-track";

function VideoCard({ item }: { item: VideoItem }) {
  return (
    <div className="w-[260px] shrink-0 overflow-hidden rounded-2xl bg-card-dark p-2 md:w-[320px]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <VideoClip slug={item.slug} label={`POV sample: ${item.task}`} placeholder={item.placeholder} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card-dark/80 to-transparent" />
        <span className="glass-dark absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-foreground">
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-rec" aria-hidden="true" />
          REC · {shortCategory(item.category)}
        </span>
        {(item.headcam || item.source === "stock") && <span className="absolute right-2.5 top-3 font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/80">{item.source === "stock" ? "Stock" : "Headcam"}</span>}
      </div>
      <div className="px-2 pb-2 pt-3">
        <h3 className="text-base font-semibold text-primary-foreground">{item.task}</h3>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/55">{item.category}</p>
      </div>
    </div>
  );
}

function Row({ items, reverse }: { items: VideoItem[]; reverse?: boolean }) {
  const { rowRef, trackRef } = useFootageTrack(Boolean(reverse));
  return (
      <div ref={rowRef} tabIndex={0} role="region" aria-label={`Sample footage row ${reverse ? 2 : 1}`} className="footage-row overflow-hidden">
        <div ref={trackRef} className="footage-track flex w-max gap-5 py-2 pr-5">
          {[...items, ...items].map((v, i) => (
            <div key={`${v.slug}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
              <VideoCard item={v} />
            </div>
          ))}
        </div>
      </div>
  );
}

export function VideoWall() {
  const credits = videoCredits(videos);
  return (
    <section id="sample-footage" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Sample footage" title="Real work, seen through the worker's eyes" subtitle="Example first-person footage across the home and workplace categories we cover." />
      </div>
      <div className="mt-12 space-y-5">
        {videoRows.map((items, index) => <Row key={index} items={items} reverse={index === 1} />)}
      </div>
      {credits && <p className="mx-auto mt-6 max-w-6xl px-6 text-xs text-muted-foreground">{credits}</p>}
    </section>
  );
}
