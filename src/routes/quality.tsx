import { createFileRoute } from "@tanstack/react-router";
import { PageHero, pageSection } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { serviceIllustrations } from "@/components/site/Illustrations";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/quality")({
  head: () =>
    pageHead({
      title: "Quality and compliance | HumanData Labs",
      description: "Consent from everyone who appears, written workplace permission, privacy rules, review before delivery and verified partners.",
      path: "/quality",
    }),
  component: Quality,
});

const items = [
  { t: "Consent from everyone who appears", d: "Every person who appears in footage gives informed consent before recording.", art: 4 },
  { t: "Written workplace permission for every site", d: "No recording starts without written permission from the workplace.", art: 1 },
  { t: "Privacy", d: "No customers, sensitive documents, screens or restricted areas are filmed.", art: 2 },
  { t: "Review before delivery", d: "Footage is reviewed for quality and compliance. Footage that fails review is not accepted or billable.", art: 3 },
  { t: "Verified partners", d: "Partners pass qualification and a pilot review before production.", art: 5 },
];

function Quality() {
  return (
    <main>
      <PageHero eyebrow="Quality and compliance" title="Quality, checked." sub="Authentic work, never staged. Consent and workplace permission on every recording. Quality reviewed before delivery." />
      <section className={`${pageSection} text-rows quality-rows`}>
        {items.map((x, i) => (
          <Reveal key={x.t} delay={(i % 2) * 80} className="quality-row">
              <h2 className="row-title">{x.t}</h2>
              <p className="quality-description">{x.d}</p>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
