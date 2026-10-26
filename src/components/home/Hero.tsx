import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Factory, FileCheck2 } from "lucide-react";
import { features } from "@/content/site";
import { useEffect, useState } from "react";
import { samples } from "@/content/samples";
import { SampleMedia } from "@/components/site/SampleMedia";
import { pill } from "@/components/site/pill";

const words = ["Robotics", "Physical AI", "Embodied AI", "Humanoids"];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="font-semibold text-teal-dark" aria-live="polite">
      <span key={words[i]} className="word-in highlight-underline">{words[i]}</span>
    </span>
  );
}

const proofs = [
  { icon: Factory, text: "Commercial and industrial workplaces only" },
  { icon: BadgeCheck, text: "Verified partners, not anonymous crowds" },
  { icon: FileCheck2, text: "Consent and workplace permission on every recording" },
];

const chips = [
  { label: "Head-mounted POV", pos: "left-0 top-[14%]" },
  { label: "Hands in frame", pos: "right-0 top-[44%]" },
  { label: "Quality reviewed", pos: "left-2 bottom-[14%]" },
];

function PhoneVisual() {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[420px]">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full glow-teal" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 520" fill="none" aria-hidden="true">
        <path d="M120 92 Q140 92 150 110" stroke="var(--teal-dark)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        <path d="M300 250 Q285 250 272 262" stroke="var(--teal-dark)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        <path d="M125 430 Q140 430 150 410" stroke="var(--teal-dark)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        {[[150, 110], [272, 262], [150, 410]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x!} cy={y!} r="5" fill="var(--teal)" stroke="var(--teal-dark)" className="pulse-node" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 h-[460px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[40px] border-[6px] border-navy bg-navy p-1 shadow-lift">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-navy" />
        <div className="h-full w-full overflow-hidden rounded-[32px]">
          <SampleMedia sample={samples[0]!} />
        </div>
      </div>
      {chips.map((c) => (
        <div key={c.label} className={`glass absolute ${c.pos} flex items-center gap-2 rounded-full border border-border px-3.5 py-2 text-sm font-medium text-navy shadow-soft`}>
          <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
          {c.label}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full glow-navy" />
      <div className="relative">
        <p className="eyebrow">Egocentric data for physical AI</p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.05] md:text-[68px]">Real hands. Real work. Real workplaces.</h1>
        <p className="mt-5 text-xl text-navy md:text-2xl">
          Training data for <RotatingWord />, captured from the worker's point of view.
        </p>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          We source, coordinate and quality-check first-person video of people doing genuine tasks in commercial and industrial workplaces, through vetted regional partners across Asia, Africa and Latin America.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/ai-teams" hash="inquiry" className={pill({ size: "lg" })}>
            Request a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/vendors" className={pill({ variant: "secondary", size: "lg" })}>
            Apply as a vendor partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        {features.datasetLicensing && (
          <Link to="/dataset-licensing" className="mt-4 inline-block text-sm font-medium text-teal-dark underline-offset-4 hover:underline">
            Own POV footage? Submit it for licensing review
          </Link>
        )}
        <ul className="mt-10 space-y-3">
          {proofs.map((p) => (
            <li key={p.text} className="flex items-center gap-3 text-[15px] text-navy-700">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface">
                <p.icon className="h-4 w-4 text-teal-dark" aria-hidden="true" />
              </span>
              {p.text}
            </li>
          ))}
        </ul>
      </div>
      <PhoneVisual />
    </section>
  );
}
