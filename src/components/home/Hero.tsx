import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, FileCheck2, House } from "lucide-react";
import { features } from "@/content/site";
import { useEffect, useState } from "react";
import { heroPhone, heroWall } from "@/content/videos";
import { HeroWall, VideoClip } from "@/components/site/VideoMedia";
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
    <span className="font-semibold text-teal" aria-live="polite">
      <span key={words[i]} className="word-in">{words[i]}</span>
    </span>
  );
}

const proofs = [
  { icon: House, text: "Real homes and real workplaces" },
  { icon: BadgeCheck, text: "Verified partners, not anonymous crowds" },
  { icon: FileCheck2, text: "Consent and permission on every recording" },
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
        <path d="M120 92 Q140 92 150 110" stroke="var(--teal)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        <path d="M300 250 Q285 250 272 262" stroke="var(--teal)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        <path d="M125 430 Q140 430 150 410" stroke="var(--teal)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />
        {[[150, 110], [272, 262], [150, 410]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x!} cy={y!} r="5" fill="var(--teal)" className="pulse-node" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 h-[460px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[40px] border-[6px] border-hero-deep bg-hero-deep p-1 shadow-lift ring-1 ring-primary-foreground/15">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-hero-deep" />
        <div className="h-full w-full overflow-hidden rounded-[32px]">
          <VideoClip slug={heroPhone.slug} label={`POV clip: ${heroPhone.task}`} placeholder={heroPhone.placeholder} />
        </div>
      </div>
      {chips.map((c) => (
        <div key={c.label} className={`glass-dark absolute ${c.pos} flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-primary-foreground`}>
          <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
          {c.label}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero-dark relative -mt-[72px] flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
      <HeroWall slug={heroWall.slug} />
      <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full glow-teal" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="max-w-[640px]">
          <p className="glass-dark inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary-foreground/90 sm:text-[11px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            EGOCENTRIC DATA FOR PHYSICAL AI
          </p>
          <h1 className="mt-6 text-[42px] font-bold leading-[1.04] text-primary-foreground md:text-[72px]">
            <span className="block">Real hands.</span>
            <span className="block">Real work.</span>
            <span className="block">Real life.</span>
          </h1>
          <p className="mt-5 text-xl text-primary-foreground/80 md:text-2xl">
            Training data for <RotatingWord />, captured from the point of view of the person doing the work.
          </p>
          <p className="mt-5 text-lg text-primary-foreground/70">
            We source, coordinate and quality-check first-person video of genuine work in homes and in commercial and industrial workplaces, through vetted partners across Asia, Africa and Latin America.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/ai-teams" hash="inquiry" className={pill({ variant: "light", size: "lg" })}>
              Request a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/vendors" className={pill({ variant: "outlineLight", size: "lg" })}>
              Apply as a vendor partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {features.datasetLicensing && (
            <Link to="/dataset-licensing" className="mt-4 inline-block text-sm font-medium text-teal underline-offset-4 hover:underline">
              Own POV footage? Submit it for licensing review
            </Link>
          )}
          <ul className="mt-10 space-y-3">
            {proofs.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-[15px] text-primary-foreground/80">
                <span className="glass-dark flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                  <p.icon className="h-4 w-4 text-teal" aria-hidden="true" />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block">
          <PhoneVisual />
        </div>
      </div>
    </section>
  );
}
