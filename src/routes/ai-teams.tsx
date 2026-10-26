import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Brain, FileCheck2, FlaskConical, Hand, ListChecks, ShieldCheck, Lock, Building } from "lucide-react";
import { IconCards, PageHero, formCard, pageSection } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/Reveal";
import { InquiryForm } from "@/components/site/Forms";
import { TextLink } from "@/components/home/Blocks";
import { pill } from "@/components/site/pill";
import { z } from "zod";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-teams")({
  validateSearch: zodValidator(z.object({ category: fallback(z.string(), "").default("") })),
  head: () =>
    pageHead({
      title: "Egocentric data for robotics and physical AI | HumanData Labs",
      description: "Request first-person workplace video for robot manipulation, physical AI and research. Reviewed before delivery, recorded with consent and workplace permission.",
      path: "/ai-teams",
    }),
  component: AiTeams,
});

function AiTeams() {
  const { category } = Route.useSearch();
  return (
    <main>
      <PageHero eyebrow="For AI and robotics teams" title="Data for physical AI" sub="First-person video of genuine work in commercial and industrial workplaces, collected through verified partners and reviewed before delivery.">
        <Link to="/ai-teams" hash="inquiry" className={pill({ size: "lg", className: "mt-8" })}>
          Request a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>
      <section className={pageSection}>
        <SectionHeader eyebrow="Use cases" title="Where teams use our data" />
        <IconCards
          items={[
            { icon: Bot, t: "Robot manipulation and tool use", d: "See how skilled workers grip, handle and use tools on real tasks." },
            { icon: Brain, t: "Physical AI and world models", d: "Ground models in how real work unfolds in real workplaces." },
            { icon: FlaskConical, t: "Research", d: "Study hand-object interaction and task structure from the worker's view." },
          ]}
        />
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Data quality" title="Reviewed before it reaches you" />
        <IconCards
          items={[
            { icon: ListChecks, t: "Review before delivery", d: "Footage is quality-checked before acceptance. Footage that fails review is not delivered." },
            { icon: Hand, t: "Hands visible", d: "Head-mounted capture angled toward the hands, so interactions stay in frame." },
            { icon: Building, t: "Real tasks", d: "Genuine work performed naturally in the worker's normal workplace. No staging." },
          ]}
        />
      </section>
      <section className={pageSection}>
        <SectionHeader eyebrow="Compliance" title="Consent, permission and privacy" />
        <IconCards
          items={[
            { icon: FileCheck2, t: "Consent", d: "Consent from everyone who appears in the footage." },
            { icon: ShieldCheck, t: "Workplace permission", d: "Written permission for every site before recording." },
            { icon: Lock, t: "Privacy", d: "No customers, sensitive documents, screens or restricted areas filmed." },
          ]}
        />
        <div className="mt-8">
          <TextLink to="/quality">Quality and compliance</TextLink>
        </div>
      </section>
      <section id="inquiry" className={`${pageSection} grid gap-10 lg:grid-cols-[1fr_1.5fr]`}>
        <SectionHeader eyebrow="Inquiry" title="Request a dataset" subtitle="Tell us the categories, volume and regions you need. We will scope it with you." />
        <div className={formCard}>
          <InquiryForm categorySlug={category} />
        </div>
      </section>
    </main>
  );
}
