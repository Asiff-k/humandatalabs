import { createFileRoute } from "@tanstack/react-router";
import { PageHero, pageSection } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { serviceIllustrations } from "@/components/site/Illustrations";
import { pageHead } from "@/lib/seo";
import { pageImages } from "@/content/images";

export const Route = createFileRoute("/quality")({
  head: () =>
    pageHead({
      title: "Quality and compliance | HumanData Labs",
      description: "Consent from everyone who appears, household or workplace permission, privacy rules, review before delivery and verified partners.",
      path: "/quality",
    }),
  component: Quality,
});

const items = [
  { t: "Consent from everyone who appears", d: "Every person who appears in footage gives informed consent before recording.", art: 4 },
  { t: "Written workplace permission for every site", d: "No recording starts without written permission from the workplace.", art: 1 },
  { t: "Household recordings", d: "Recording in a home needs permission from the household and consent from everyone who appears.", art: 1 },
  { t: "Privacy", d: "No customers, sensitive documents, screens or restricted areas are filmed.", art: 2 },
  { t: "Review before delivery", d: "Footage is reviewed for quality and compliance. Footage that fails review is not accepted or billable.", art: 3 },
  { t: "Verified partners", d: "Partners pass qualification and a pilot review before production.", art: 5 },
];

function Quality() {
  return (
    <main>
      <PageHero image={pageImages["page-quality"]} eyebrow="Quality and compliance" title="Quality and compliance" sub="Authentic work, never staged. Consent and household or workplace permission on every recording. Quality reviewed before delivery." />
      <section className={`${pageSection} grid gap-5 md:grid-cols-2`}>
        {items.map((x, i) => (
          <Reveal key={x.t} delay={(i % 2) * 80} className="card-hover flex gap-6 rounded-3xl border border-border bg-card p-7 shadow-soft">
            <div className="flex-1">
              <p className="font-mono text-sm font-medium text-teal-dark">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 text-xl font-semibold">{x.t}</h2>
              <p className="mt-2 text-[15px] text-muted-foreground">{x.d}</p>
            </div>
            {serviceIllustrations[x.art]}
          </Reveal>
        ))}
      </section>
    </main>
  );
}
