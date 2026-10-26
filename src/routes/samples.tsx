import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { samples, sampleCategories, sampleSpec, type Sample, type SampleCategory } from "@/content/samples";
import { SampleCard } from "@/components/site/SampleCard";
import { SampleMedia } from "@/components/site/SampleMedia";
import { SectionHeader, Reveal } from "@/components/site/Reveal";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { ContactForm } from "@/components/site/ContactForm";
import { pill } from "@/components/site/pill";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/samples")({
  head: () =>
    pageHead({
      title: "Sample library: POV task footage | HumanData Labs",
      description: "Browse egocentric video samples across kitchens, homes, retail, warehouses, factories and workshops. Full-resolution footage is delivered under NDA.",
      path: "/samples",
    }),
  component: SamplesPage,
});

function SamplesPage() {
  const [filter, setFilter] = useState<"All" | SampleCategory>("All");
  const [active, setActive] = useState<Sample | null>(null);
  const [requested, setRequested] = useState<string>("");
  const list = filter === "All" ? samples : samples.filter((s) => s.category === filter);

  const request = (s: Sample) => {
    setRequested(`Requesting sample ${s.id} (${s.task}).`);
    setActive(null);
    setTimeout(() => document.getElementById("request")?.scrollIntoView({ behavior: "smooth" }), 250);
  };

  return (
    <main className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-24">
      <SectionHeader as="h1" eyebrow="Samples" title="Sample library" subtitle="Previews are short excerpts. Full-resolution footage is delivered with the dataset under NDA." />
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {(["All", ...sampleCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === c ? "border-navy bg-navy text-primary-foreground" : "border-border bg-surface text-navy hover:border-teal-dark",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <SampleCard key={s.id} sample={s} onClick={() => setActive(s)} />
        ))}
      </div>

      <Sheet open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto bg-background sm:max-w-md">
          {active && (
            <div className="space-y-6 pt-4">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                <SampleMedia sample={active} />
              </div>
              <div>
                <SheetTitle className="font-display text-2xl font-bold text-navy">{active.task}</SheetTitle>
                <SheetDescription className="mt-1 inline-flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-teal-dark" aria-hidden="true" /> {active.location}
                </SheetDescription>
                {active.placeholder && <PlaceholderPill className="ml-2" />}
              </div>
              <dl className="divide-y divide-border rounded-2xl border border-border bg-card px-4">
                {[
                  ["Task ID", active.id],
                  ["Environment", active.environment],
                  ["Capture method", sampleSpec.captureMethod],
                  ["Perspective", sampleSpec.perspective],
                  ["Duration", active.duration],
                  ["Resolution", sampleSpec.resolution],
                  ["Frame rate", sampleSpec.frameRate],
                  ["Codec", sampleSpec.codec],
                  ["Audio", sampleSpec.audio],
                  ["Hands visible", sampleSpec.handsVisible],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{k}</dt>
                    <dd className="text-right text-sm font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={() => request(active)} className={pill({ className: "w-full" })}>
                Request this sample <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <section id="request" className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <SectionHeader eyebrow="Request" title="Request full-resolution samples" subtitle="Tell us which tasks you want to review. We share full clips under NDA." />
        <Reveal className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
          <ContactForm key={requested} defaultNeed={requested} submitLabel="Request samples" />
        </Reveal>
      </section>
    </main>
  );
}
