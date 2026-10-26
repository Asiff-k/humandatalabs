import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, HandCoins, SearchCheck, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { site } from "@/content/site";
import { BridgeArt } from "@/components/site/Illustrations";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { pill } from "@/components/site/pill";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About HumanData Labs: the bridge between human skill and ML",
      description: "HumanData Labs connects skilled people doing real work with teams training robots and embodied AI. Consent first, fair pay, auditable quality.",
      path: "/about",
    }),
  component: AboutPage,
});

const principles = [
  { icon: ShieldCheck, t: "Consent first", d: "Every contributor understands and agrees to how their footage is used. Records are kept for every clip." },
  { icon: HandCoins, t: "Fair pay for real work", d: "Contributors are paid for approved hours, with clear briefs and no hidden rejections." },
  { icon: SearchCheck, t: "Quality you can audit", d: "Human QA on every hour, with notes you can trace back to each delivered clip." },
];

function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-6 pt-16 text-center md:pt-24">
        <p className="eyebrow">About</p>
        <h1 className="mx-auto mt-5 max-w-3xl text-[40px] font-bold leading-[1.05] md:text-[64px]">The bridge between human skill and machine learning</h1>
        <BridgeArt className="mx-auto mt-12 w-full max-w-3xl" />
      </section>
      <section className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <p className="eyebrow">Our story</p>
            <PlaceholderPill show={site.story.placeholder} />
          </div>
          {site.story.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-5 text-lg leading-relaxed text-navy-700">{p}</p>
          ))}
        </Reveal>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader eyebrow="Principles" title="What we will not compromise on" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.t} delay={i * 80} className="card-hover rounded-3xl border border-border bg-card p-7 shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <p.icon className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader eyebrow="Team" title="The people behind the network" />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {site.team.map((m, i) => (
            <Reveal key={i} delay={i * 80} className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-teal" aria-hidden="true">{m.initials}</div>
              <h3 className="mt-4 text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-muted-foreground">{m.role}</p>
              <PlaceholderPill show={m.placeholder} className="mt-3" />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-center">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full glow-teal" />
          <h2 className="relative text-3xl font-bold text-primary-foreground md:text-4xl">Have a dataset in mind?</h2>
          <p className="relative mt-3 text-primary-foreground/75">Tell us the tasks, regions and volume. We will scope it with you.</p>
          <Link to="/" hash="contact" className={pill({ variant: "onDark", size: "lg", className: "relative mt-8" })}>
            Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
