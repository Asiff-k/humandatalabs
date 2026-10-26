import type { Sample } from "@/content/samples";
import { SampleMedia } from "./SampleMedia";

export function SampleCard({ sample }: { sample: Sample }) {
  return (
    <div className="card-hover block w-full rounded-3xl border border-border bg-card p-2 text-left shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <SampleMedia sample={sample} />
      </div>
      <div className="px-2 pb-1 pt-3">
        <h3 className="font-display text-base font-semibold">{sample.task}</h3>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{sample.category}</p>
      </div>
    </div>
  );
}
