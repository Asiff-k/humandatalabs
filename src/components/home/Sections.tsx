import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { samples } from "@/content/samples";
import { specSheet, stats } from "@/content/stats";
import { networkCountries } from "@/content/network";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { SampleCard } from "@/components/site/SampleCard";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { serviceIllustrations, WorldMap } from "@/components/site/Illustrations";
import { ContactForm } from "@/components/site/ContactForm";
import { pill } from "@/components/site/pill";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-6xl px-6";
const section = "relative py-20 md:py-28";

function MarqueeRow({ items, reverse }: { items: typeof samples; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div className={cn("marquee-track flex w-max gap-5 py-3", reverse && "reverse")}>
        {[...items, ...items].map((s, i) => (
          <div key={`${s.id}-${i}`} className="w-[280px] shrink-0 md:w-[320px]" aria-hidden={i >= items.length ? true : undefined}>
            <SampleCard sample={s} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SamplesWall() {
  return (
    <section id="samples-preview" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="Samples" title="POV footage across real-world tasks" subtitle="Representative task types we capture. Full-resolution clips are shared under NDA." />
      </div>
      <div className="mt-12 space-y-4">
        <MarqueeRow items={samples.slice(0, 6)} />
        <MarqueeRow items={samples.slice(6)} reverse />
      </div>
      <div className={cn(wrap, "mt-10")}>
        <Link to="/samples" className={pill({ variant: "secondary" })}>
          Browse the sample library <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

const services = [
  ["Custom POV capture", "Head or chest mounted smartphone capture of the tasks, environments and durations you specify."],
  ["Task and environment sourcing", "We find the homes, kitchens, workshops, stores and workers your dataset needs."],
  ["Capture spec control", "Resolution, frame rate, mount position, hands-in-frame and clip length set per project."],
  ["Human QA on every hour", "Each clip is reviewed for framing, blur, task completion and privacy before it counts as delivered."],
  ["Consent first", "Every contributor gives informed, documented consent for their footage to be used in AI training."],
  ["Organized delivery", "Clips delivered with task, environment, device and duration details in the folder structure you choose."],
];

export function Services() {
  return (
    <section id="services" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="What we deliver" title="Egocentric video, built to your brief" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 80} className="card-hover flex gap-6 rounded-3xl border border-border bg-card p-7 shadow-soft">
              <div className="flex-1">
                <p className="font-mono text-sm font-medium text-teal-dark">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground">{d}</p>
              </div>
              {serviceIllustrations[i]}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    ["Share your brief", "Tasks, environments, regions, volume, specs."],
    ["Pilot batch", `A small paid pilot so you can check quality before scaling. Turnaround: ${site.pilotTurnaround.value}.`],
    ["Scale capture", "We distribute tasks across our contributor and vendor network."],
    ["QA and delivery", "Rolling deliveries of approved hours, with QA notes."],
  ];
  return (
    <section id="how-it-works" className={section}>
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full glow-teal opacity-60" />
      <div className={wrap}>
        <SectionHeader eyebrow="How it works" title="From brief to delivered hours" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-navy/20 md:bottom-auto md:left-3 md:right-3 md:top-[11px] md:h-px md:w-auto" aria-hidden="true" />
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 100} className="relative pl-10 md:pl-0">
              <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-teal-dark bg-surface md:relative">
                <span className="pulse-node h-2.5 w-2.5 rounded-full bg-teal" style={{ animationDelay: `${i * 300}ms` }} />
              </span>
              <p className="mt-0 font-mono text-xs text-teal-dark md:mt-6">STEP {i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                {d}
                {i === 1 && site.pilotTurnaround.placeholder && <PlaceholderPill className="ml-2 align-middle" />}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SpecSheet() {
  return (
    <section className={section}>
      <div className={cn(wrap, "grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start")}>
        <SectionHeader title="What a delivered clip looks like" subtitle="Example spec. Every value is configurable per project." />
        <Reveal className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Clip spec · example</p>
            <PlaceholderPill show={specSheet.placeholder} />
          </div>
          <dl className="divide-y divide-border">
            {specSheet.rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{k}</dt>
                <dd className="text-[15px] font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Network() {
  return (
    <section id="network" className={section}>
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]")}>
        <div>
          <SectionHeader eyebrow="Network" title="Captured locally, delivered globally" subtitle="A distributed network of contributors and capture vendors lets us record the environments and tasks your model has not seen yet." />
          <Reveal className="mt-8">
            <ul className="flex flex-wrap gap-2" aria-label="Capture countries">
              {networkCountries.map((c) => (
                <li key={c.name} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-navy">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-dark" aria-hidden="true" /> {c.name}
                </li>
              ))}
            </ul>
            {networkCountries.some((c) => c.placeholder) && <PlaceholderPill className="mt-3 flex w-fit" />}
            <a href="#contact" className={pill({ className: "mt-8 flex w-fit" })}>
              Book a call <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <Reveal className="relative">
          <div className="pointer-events-none absolute inset-10 rounded-full glow-teal opacity-70" />
          <WorldMap className="relative w-full" />
        </Reveal>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="py-10">
      <div className={wrap}>
        <Reveal className="relative rounded-3xl border border-border bg-card px-6 py-10 shadow-soft">
          {stats.some((s) => s.placeholder) && <PlaceholderPill className="absolute right-5 top-4" />}
          <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-border">
            {stats.map((s) => (
              <div key={s.label} className="px-4 text-center">
                <dd className="font-display text-4xl font-bold text-navy md:text-5xl">{s.value}</dd>
                <dt className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function PartnerBand() {
  return (
    <section className={section}>
      <div className={wrap}>
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-primary-foreground md:px-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full glow-teal" />
          <div className="relative max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">For capture teams</p>
            <h2 className="mt-4 text-3xl font-bold text-primary-foreground md:text-[40px] md:leading-tight">Run a team that can record? Partner with us.</h2>
            <p className="mt-4 text-lg text-primary-foreground/75">Smartphone capture, clear task briefs, and payment per approved hour.</p>
            <Link to="/partners" className={pill({ variant: "onDark", size: "lg", className: "mt-8" })}>
              Apply as a capture partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const half = Math.ceil(faq.length / 2);
  const cols = [faq.slice(0, half), faq.slice(half)];
  return (
    <section id="faq" className={section}>
      <div className={wrap}>
        <SectionHeader eyebrow="FAQ" title="Questions buyers ask first" />
        <div className="mt-12 grid gap-x-8 md:grid-cols-2">
          {cols.map((col, ci) => (
            <Accordion key={ci} type="single" collapsible>
              {col.map((f, i) => (
                <AccordionItem key={f.q} value={`${ci}-${i}`}>
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-navy hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-[15px] text-muted-foreground">
                    {f.a} {f.placeholder && <PlaceholderPill className="ml-1" />}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={section}>
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full glow-teal opacity-50" />
      <div className={cn(wrap, "relative grid gap-12 lg:grid-cols-[1fr_1.3fr]")}>
        <div>
          <SectionHeader eyebrow="Contact" title="Tell us what you need captured" subtitle="We scope every project with you before capture starts." />
          <Reveal className="mt-8 space-y-4">
            <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy">
              Reply time: {site.replyTime.value} <PlaceholderPill show={site.replyTime.placeholder} />
            </p>
            <a href={`mailto:${site.email.value}`} className="inline-flex flex-wrap items-center gap-2 font-medium text-teal-dark hover:underline">
              <Mail className="h-4 w-4" aria-hidden="true" /> {site.email.value}
              <PlaceholderPill show={site.email.placeholder} />
            </a>
          </Reveal>
        </div>
        <Reveal className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
