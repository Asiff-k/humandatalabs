import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { categories } from "@/content/categories";
import { faq, type FaqItem } from "@/content/faq";
import { site } from "@/content/site";
import { Reveal } from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { cn } from "@/lib/utils";

export const buyerSteps = [
  ["Tell us what you need", "Categories, volume and regions."],
  ["We match qualified partners", "Vetted regional partners with access to the right homes and workplaces."],
  ["Pilot collection and quality review", "A first batch so you can check footage before scaling."],
  ["Scaled delivery of reviewed footage", "Footage is reviewed before it reaches you."],
];
export const vendorSteps = [
  ["Apply", "Share your coverage, workforce and site access."],
  ["Share relevant samples", "Show us footage that reflects your access and recording quality."],
  ["Qualification and pilot review", "We check samples, permissions and a pilot batch."],
  ["Onboarding and approved production", "Approved partners receive detailed requirements and start production."],
];

export function Timeline({ steps }: { steps: string[][] }) {
  return (
    <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      <div className="absolute bottom-2 left-[11px] top-2 w-px bg-navy/20 md:bottom-auto md:left-3 md:right-3 md:top-[11px] md:h-px md:w-auto" aria-hidden="true" />
      {steps.map(([t, d], i) => (
        <Reveal as="li" key={t} delay={i * 100} className="relative pl-10 md:pl-0">
          <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-teal-dark bg-surface md:relative">
            <span className="pulse-node h-2.5 w-2.5 rounded-full bg-teal" style={{ animationDelay: `${i * 300}ms` }} />
          </span>
          <p className="font-mono text-xs text-teal-dark md:mt-6">STEP {i + 1}</p>
          <h3 className="mt-2 text-lg font-semibold">{t}</h3>
          <p className="mt-2 text-[15px] text-muted-foreground">{d}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function HowItWorksTabs() {
  const [tab, setTab] = useState<"ai" | "vendor">("ai");
  return (
    <div>
      <div role="tablist" aria-label="Audience" className="inline-flex rounded-full border border-border bg-surface p-1 shadow-soft">
        {([["ai", "For AI teams"], ["vendor", "For vendor partners"]] as const).map(([k, l]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn("rounded-full px-4 py-2 text-sm font-medium transition-colors", tab === k ? "bg-navy text-primary-foreground" : "text-navy hover:text-teal-dark")}
          >
            {l}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-12">
        <Timeline key={tab} steps={tab === "ai" ? buyerSteps : vendorSteps} />
        {tab === "vendor" && <NoGuarantee className="mt-10" />}
      </div>
    </div>
  );
}

export function NoGuarantee({ className }: { className?: string }) {
  return <p className={cn("rounded-2xl border border-dashed border-teal-dark bg-surface px-4 py-3 text-sm text-navy", className)}>{site.noGuarantee}</p>;
}

export const accepted = [
  "First-person view from a head-mounted smartphone, angled down toward the hands",
  "Minimum 1080p",
  "Hands and fingers visible when handling objects",
  "Stable footage, good lighting, clean lens",
  "Real tasks performed naturally, no staging",
];
export const notAccepted = [
  "Chest-mounted, handheld or third-person footage",
  "Filming customers or anyone who has not consented",
  "Documents, screens or restricted areas",
  "Recording without the required permission and consent",
];

export function StandardsCards() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
        <Reveal className="rounded-3xl border border-border bg-card p-7 shadow-soft">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">Accepted</p>
          <ul className="mt-5 space-y-4">
            {accepted.map((a) => (
              <li key={a} className="flex gap-3 text-[15px] text-navy">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"><Check className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" /></span>
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={80} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Not accepted</p>
          <ul className="mt-5 space-y-4">
            {notAccepted.map((a) => (
              <li key={a} className="flex gap-3 text-[15px] text-navy">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted"><X className="h-3.5 w-3.5 text-destructive" aria-hidden="true" /></span>
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">{site.onboardingNote}</p>
    </div>
  );
}

export function CategoryGrid() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {categories.map((c, i) => (
          <Reveal as="li" key={c.name} delay={(i % 4) * 50} className="card-hover flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
              <c.icon className="h-5 w-5 text-teal-dark" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold leading-snug text-navy md:text-[15px]">{c.name}</span>
            {c.tasks && <span className="text-xs leading-snug text-muted-foreground">{c.tasks}</span>}
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function FaqList({ items = faq, twoCol = true }: { items?: FaqItem[]; twoCol?: boolean }) {
  const half = Math.ceil(items.length / 2);
  const cols = twoCol ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div className={cn("grid gap-x-8", twoCol && "md:grid-cols-2")}>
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
  );
}

export function TextLink({ to, children }: { to: "/faq" | "/quality"; children: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 font-medium text-teal-dark hover:underline">
      {children} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
