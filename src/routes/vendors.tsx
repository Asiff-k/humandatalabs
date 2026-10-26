import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, FileSignature, Video } from "lucide-react";
import { IconCards, PageHero, formCard, pageSection } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/Reveal";
import { VendorForm } from "@/components/site/Forms";
import { FaqList, NoGuarantee, StandardsCards, Timeline, vendorSteps } from "@/components/home/Blocks";
import { faq } from "@/content/faq";
import { pill } from "@/components/site/pill";
import { pageHead } from "@/lib/seo";
import { pageImages } from "@/content/images";

export const Route = createFileRoute("/vendors")({
  head: () =>
    pageHead({
      title: "Apply as a vendor partner | HumanData Labs",
      description: "Collection teams with genuine access to homes or commercial and industrial workplaces can apply to partner with us on first-person POV collection.",
      path: "/vendors",
    }),
  component: Vendors,
});

function Vendors() {
  return (
    <main>
      <PageHero image={pageImages["page-vendors"]} eyebrow="For collection vendors" title="Partner with us on real-world POV collection" sub="We work with collection teams that have genuine access to homes or commercial and industrial workplaces.">
        <Link to="/vendors" hash="apply" className={pill({ size: "lg", className: "mt-8" })}>
          Apply as a vendor partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <NoGuarantee className="mt-6 max-w-xl" />
      </PageHero>
      <section className={pageSection}>
        <SectionHeader eyebrow="Who we look for" title="Teams with real site access" />
        <IconCards
          items={[
            { icon: Building2, t: "Site access", d: "Teams with access to homes or workplaces in our 15 categories." },
            { icon: FileSignature, t: "Written filming permission", d: "Ability to secure written permission from each site before recording." },
            { icon: Video, t: "Field or POV experience", d: "Experience with field data or POV recording is a plus, not a requirement." },
          ]}
        />
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Requirements" title="Public recording standards" />
        <div className="mt-10">
          <StandardsCards />
        </div>
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Process" title="From application to approved production" />
        <div className="mt-12">
          <Timeline steps={vendorSteps} />
        </div>
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Vendor FAQ" title="Questions vendors ask" />
        <div className="mt-10">
          <FaqList items={faq.filter((f) => f.audience === "vendor")} />
        </div>
      </section>
      <section id="apply" className={`${pageSection} grid gap-10 lg:grid-cols-[1fr_1.5fr]`}>
        <SectionHeader eyebrow="Apply" title="Vendor application" subtitle="Tell us about your team, coverage and site access." />
        <div className={formCard}>
          <VendorForm />
        </div>
      </section>
    </main>
  );
}
