import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, Camera, ClipboardCheck, ClipboardList, HandCoins, Map, Smartphone, User, Users, UserCheck } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { PartnerForm } from "@/components/site/PartnerForm";
import { BridgeArt } from "@/components/site/Illustrations";
import { pill } from "@/components/site/pill";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/partners")({
  head: () =>
    pageHead({
      title: "Become a capture partner | HumanData Labs",
      description: "Record real-world tasks on a smartphone and get paid per approved hour. HumanData Labs works with capture teams, agencies, organizers and individual contributors.",
      path: "/partners",
    }),
  component: PartnersPage,
});

const who = [
  { icon: Users, t: "Capture teams", d: "Groups already recording field footage who can take on structured briefs." },
  { icon: Building2, t: "Small agencies", d: "Data and media agencies with local reach and reliable coordinators." },
  { icon: Map, t: "Community organizers", d: "People who can recruit and support contributors in their area." },
  { icon: User, t: "Individual contributors", d: "Skilled workers who want to record the tasks they already do." },
];
const need = [
  { icon: Smartphone, t: "A recent smartphone", d: "Able to record stable 1080p at 30 fps." },
  { icon: Camera, t: "A head or chest mount", d: "So hands and task stay in frame." },
  { icon: Building2, t: "Access to real environments", d: "Homes, kitchens, shops, workshops and more." },
  { icon: ClipboardList, t: "Ability to follow a brief", d: "Clear task scripts, consistently followed." },
];
const steps = [
  { icon: ClipboardCheck, t: "Apply", d: "Tell us about your team, devices and environments." },
  { icon: Camera, t: "Test task", d: "Record a short test so we can check quality." },
  { icon: UserCheck, t: "Onboarding", d: "Get capture guidelines, consent flow and briefs." },
  { icon: HandCoins, t: "Get paid", d: "Paid per approved hour after QA review." },
];

function CardGrid({ items }: { items: typeof who }) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((x, i) => (
        <Reveal key={x.t} delay={i * 70} className="card-hover rounded-3xl border border-border bg-card p-6 shadow-soft">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <x.icon className="h-5 w-5 text-teal-dark" aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">{x.t}</h3>
          <p className="mt-2 text-[15px] text-muted-foreground">{x.d}</p>
        </Reveal>
      ))}
    </div>
  );
}

function PartnersPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-16 md:pt-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">For capture teams and vendors</p>
          <h1 className="mt-5 text-[40px] font-bold leading-[1.05] md:text-[64px]">Record real-world tasks. Get paid per approved hour.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">Smartphone capture, clear task briefs and a QA process that tells you exactly what counts.</p>
          <a href="#apply" className={pill({ size: "lg", className: "mt-8" })}>
            Apply now <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <BridgeArt className="w-full" />
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader eyebrow="Who we work with" title="Built for people who can record" />
        <CardGrid items={who} />
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader eyebrow="What you need" title="A simple capture kit" />
        <CardGrid items={need} />
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader eyebrow="How it works" title="From application to paid hours" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 70} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <p className="font-mono text-sm text-teal-dark">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>
      <section id="apply" className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeader eyebrow="Apply" title="Apply as a capture partner" subtitle="We review every application and reply with a short test task." />
        <Reveal className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
          <PartnerForm />
        </Reveal>
      </section>
    </main>
  );
}
