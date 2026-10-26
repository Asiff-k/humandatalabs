import { MapPin } from "lucide-react";
import type { Sample } from "@/content/samples";
import { SampleMedia } from "./SampleMedia";

export function SampleCard({ sample, onClick }: { sample: Sample; onClick?: () => void }) {
  const inner = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <SampleMedia sample={sample} />
        <span className="glass absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-navy">
          <MapPin className="h-3 w-3 text-teal-dark" aria-hidden="true" /> {sample.location}
        </span>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-3">
        <h3 className="font-display text-base font-semibold">{sample.task}</h3>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{sample.category}</span>
      </div>
    </>
  );
  const cls = "card-hover block w-full rounded-3xl border border-border bg-card p-2 text-left shadow-soft";
  return onClick ? (
    <button type="button" onClick={onClick} className={cls} aria-label={`Open details for ${sample.task}`}>
      {inner}
    </button>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
