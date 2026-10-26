import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { samples } from "@/content/samples";
import { regions } from "@/content/regions";
import { faq } from "@/content/faq";
import { features, site } from "@/content/site";
import { statsBand } from "@/content/stats";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { SampleCard } from "@/components/site/SampleCard";
import { DomeShowcase } from "@/components/site/DomeShowcase";
import { galleryItems } from "@/content/gallery";
import { hasReferenceImagery } from "@/lib/gallery";
import { serviceIllustrations, WorldMap } from "@/components/site/Illustrations";
import { pill } from "@/components/site/pill";
import { cn } from "@/lib/utils";
import { CategoryGrid, FaqList, HowItWorksTabs, StandardsCards, TextLink } from "./Blocks";

const wrap = "mx-auto max-w-6xl px-6";
const section = "relative py-20 md:py-28";

function MarqueeRow({ items, reverse }: { items: typeof samples; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div className={cn("marquee-track flex w-max gap-5 py-3", reverse && "reverse")}>
        {[...items, ...items].map((s, i) => (
          <div key={`${s.id}-${i}`} className="w-[260px] shrink-0 md:w-[300px]" aria-hidden={i >= items.length ? true : undefined}>
            <SampleCard sample={s} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PovWall() {
  return (
    <section id="tasks" className={section}>
      <div className={wrap}>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="eyebrow">POV DATA</p>
          {hasReferenceImagery(galleryItems) && <span className="inline-flex rounded-full border border-dashed border-teal-dark bg-surface px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-dark">REFERENCE IMAGERY</span>}
        </div>
        <SectionHeader title="First-person data, from every angle" subtitle="Head-mounted capture, hands at work, and the views physical AI learns from." />
        <DomeShowcase />
      </div>
    </section>
  );
}

const services = [
  {
    t: "Fresh commercial POV collection",
    d: "New first-person recordings of workers performing genuine tasks in their normal workplace, captured with a head-mounted smartphone.",
    b: ["Real commercial and industrial sites only", "Natural, purposeful tasks", "Hands and fingers clearly visible", "Workplace authorization and participant consent required", "Reviewed for quality before acceptance"],
    art: 0,
    show: true,
  },
  {
    t: "Existing dataset licensing",
    d: "We review previously recorded first-person footage for non-exclusive commercial licensing.",
    b: ["Verified origin, consent and right to license onward", "Category and quality review before any offer", "Kept fully separate from fresh collection, never presented as newly recorded"],
    art: 5,
    show: features.datasetLicensing,
  },
  {
    t: "Partner network and operations",
    d: "We qualify and coordinate regional collection partners so you work with one accountable team.",
    b: ["Vendor qualification and onboarding", "Site permission and consent checks", "Collection coordination and quality control", "Delivery of reviewed footage"],
    art: 1,
    show: true,
  },
].filter((s) => s.show);

export function WhatWeDo() {
  return (
    <section id="what-we-do" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="What we do" title="Collection, licensing and the network behind it" />
        <div className={cn("mt-12 grid gap-5", services.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 80} className="card-hover flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-sm font-medium text-teal-dark">{String(i + 1).padStart(2, "0")}</p>
                {serviceIllustrations[s.art]}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.d}</p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                {s.b.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm text-navy">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Environments() {
  return (
    <section id="environments" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="Environments" title="Environments we capture" subtitle="Commercial and industrial workplaces across 14 categories." />
        <div className="mt-12">
          <CategoryGrid />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className={section}>
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full glow-teal opacity-60" />
      <div className={wrap}>
        <SectionHeader eyebrow="How it works" title="Two paths, one process" />
        <div className="mt-10">
          <HowItWorksTabs />
        </div>
      </div>
    </section>
  );
}

export function Standards() {
  return (
    <section id="standards" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="Standards" title="Recording standards" />
        <div className="mt-12">
          <StandardsCards />
        </div>
      </div>
    </section>
  );
}

export function Regions() {
  return (
    <section id="regions" className={section}>
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]")}>
        <div>
          <SectionHeader eyebrow="Regions" title="Regional partners, global delivery" subtitle={`We are based in Bangladesh and work with partners across Asia, Africa, and Latin America. Eligibility varies by project.`} />
        </div>
        <Reveal className="relative">
          <WorldMap className="relative w-full" />
        </Reveal>
      </div>
      <div className={cn(wrap, "mt-10 grid gap-5 md:grid-cols-3")}>
        {regions.map((r, i) => (
          <Reveal key={r.name} delay={i * 80} className="card-hover rounded-3xl border border-border bg-card p-6 shadow-soft">
            <span className="flex items-center gap-2">
              <span className="pulse-node h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
              <h3 className="text-lg font-semibold">{r.name}</h3>
            </span>
            <p className="mt-2 text-[15px] text-muted-foreground">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function StatsBand() {
  if (!statsBand.enabled) return null;
  return null;
}

export function AudienceCards() {
  const cards = [
    { t: "For AI and robotics teams", d: "Reliable, compliant egocentric data at scale.", cta: "Request a dataset", to: "/ai-teams" as const, hash: "inquiry", dark: true, show: true },
    { t: "For collection vendors", d: "Paid collection work for your teams, based on approved recording hours under a written agreement.", cta: "Apply as a vendor partner", to: "/vendors" as const, note: site.noGuarantee, show: true },
    { t: "For dataset owners", d: "License existing POV footage after origin, consent and rights review.", cta: "Submit a dataset", to: "/dataset-licensing" as const, show: features.datasetLicensing },
  ].filter((c) => c.show);
  return (
    <section className={section}>
      <div className={cn(wrap, "grid gap-5", cards.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
        {cards.map((c, i) => (
          <Reveal
            key={c.t}
            delay={i * 80}
            className={cn(
              "relative flex flex-col overflow-hidden rounded-3xl p-8",
              c.dark ? "bg-navy text-primary-foreground" : "card-hover border border-border bg-card shadow-soft",
            )}
          >
            {c.dark && <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full glow-teal" />}
            <h2 className={cn("relative text-2xl font-bold", c.dark && "text-primary-foreground")}>{c.t}</h2>
            <p className={cn("relative mt-3 flex-1 text-[15px]", c.dark ? "text-primary-foreground/75" : "text-muted-foreground")}>{c.d}</p>
            {c.note && <p className="mt-4 text-xs text-muted-foreground">{c.note}</p>}
            <Link
              to={c.to}
              {...(c.hash ? { hash: c.hash } : {})}
              className={pill({ variant: c.dark ? "onDark" : "secondary", className: "relative mt-6 w-fit" })}
            >
              {c.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export const homeFaq = faq.filter((f) => ["What is egocentric data?", "Do you record in homes?", "Is filming done with permission?", "Do you accept existing footage?"].includes(f.q));

export function FaqPreview() {
  return (
    <section id="faq" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="FAQ" title="Common questions" />
        <div className="mt-12">
          <FaqList items={homeFaq} />
        </div>
        <div className="mt-8">
          <TextLink to="/faq">All questions</TextLink>
        </div>
      </div>
    </section>
  );
}
