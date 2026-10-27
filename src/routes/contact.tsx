import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Database, Mail, MessageCircle, Users, Bot } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/site/Reveal";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { features, site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact our data collection team | HumanData Labs",
      description: "Contact HumanData Labs to request a first-person dataset, apply as a collection vendor partner or submit existing POV footage for licensing review.",
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  const cards = [
    { icon: Bot, t: "AI teams", d: "Request a dataset for robotics, physical AI or research.", cta: "Request a dataset", to: "/ai-teams" as const, hash: "inquiry", show: true },
    { icon: Users, t: "Vendor partners", d: "Apply with your coverage, workforce and site access.", cta: "Apply as a vendor partner", to: "/vendors" as const, hash: "apply", show: true },
    { icon: Database, t: "Dataset owners", d: "Submit existing POV footage for licensing review.", cta: "Submit a dataset", to: "/dataset-licensing" as const, hash: "submit", show: features.datasetLicensing },
  ].filter((c) => c.show);
  return (
    <main className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-24">
      <SectionHeader as="h1" eyebrow="Contact" title="Talk to us" subtitle="Choose the path that fits you, or reach us directly." />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 80}>
            <Link to={c.to} hash={c.hash} className="card-hover flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <c.icon className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold">{c.t}</h2>
              <p className="mt-2 flex-1 text-[15px] text-muted-foreground">{c.d}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-teal-dark">
                {c.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-soft sm:flex-row sm:gap-10">
        <p className="flex flex-wrap items-center gap-2 text-navy">
          <Mail className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          <a href={`mailto:${site.email.value}`} className="font-medium hover:text-teal-dark">{site.email.value}</a>
          <PlaceholderPill show={site.email.placeholder} />
        </p>
        <p className="flex flex-wrap items-center gap-2 text-navy">
          <MessageCircle className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          <span className="font-medium">WhatsApp {site.whatsapp.value}</span>
          <PlaceholderPill show={site.whatsapp.placeholder} />
        </p>
      </Reveal>
    </main>
  );
}
