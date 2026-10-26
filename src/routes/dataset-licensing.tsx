import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, formCard, pageSection } from "@/components/site/PageHero";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { LicensingForm } from "@/components/site/Forms";
import { Timeline } from "@/components/home/Blocks";
import { features } from "@/content/site";
import { pill } from "@/components/site/pill";
import { pageHead } from "@/lib/seo";
import { pageImages } from "@/content/images";

export const Route = createFileRoute("/dataset-licensing")({
  beforeLoad: () => {
    if (!features.datasetLicensing) throw notFound();
  },
  head: () =>
    pageHead({
      title: "License your existing POV footage | HumanData Labs",
      description: "Submit previously recorded head-mounted first-person footage of genuine commercial work for non-exclusive licensing review.",
      path: "/dataset-licensing",
    }),
  component: Licensing,
});

function Licensing() {
  return (
    <main>
      <PageHero image={pageImages["page-licensing"]} eyebrow="For dataset owners" title="License your existing POV footage" sub="We review previously recorded first-person footage for non-exclusive commercial licensing.">
        <Link to="/dataset-licensing" hash="submit" className={pill({ size: "lg", className: "mt-8" })}>
          Submit a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>
      <section className={pageSection}>
        <SectionHeader eyebrow="What we accept" title="Genuine commercial work, documented properly" />
        <Reveal className="mt-8 max-w-3xl rounded-3xl border border-border bg-card p-7 text-lg text-navy shadow-soft">
          Head-mounted first-person footage of genuine commercial work, with documented consent and the rights to license it onward.
        </Reveal>
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Review process" title="How licensing review works" />
        <div className="mt-12">
          <Timeline
            steps={[
              ["Submit", "Share categories, hours and a sample link."],
              ["Category and quality review", "We check fit with our categories and recording standards."],
              ["Origin, consent and rights verification", "We verify where it came from and what you can license."],
              ["Non-exclusive licensing offer", "If it qualifies, we make a non-exclusive offer."],
            ]}
          />
        </div>
        <p className="mt-10 rounded-2xl border border-dashed border-teal-dark bg-surface px-4 py-3 text-sm text-navy">
          Licensed footage is kept separate from fresh collection and is never presented as newly recorded.
        </p>
      </section>
      <section id="submit" className={`${pageSection} grid gap-10 lg:grid-cols-[1fr_1.5fr]`}>
        <SectionHeader eyebrow="Submit" title="Submit a dataset for review" />
        <div className={formCard}>
          <LicensingForm />
        </div>
      </section>
    </main>
  );
}
