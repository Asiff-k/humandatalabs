import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, FileCheck2, House } from "lucide-react";
import { features } from "@/content/site";
import { useEffect, useRef, useState, type ReactNode } from "react";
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

const portraitChips = [
  { label: "Head-mounted POV", pos: "left-0 top-[14%]" },
  { label: "Hands in frame", pos: "right-0 top-[44%]" },
  { label: "Quality reviewed", pos: "left-2 bottom-[14%]" },
];
const landscapeChips = [
  { label: "Head-mounted POV", pos: "left-0 top-[9%]" },
  { label: "Hands in frame", pos: "right-0 top-[16%]" },
  { label: "Quality reviewed", pos: "left-1/2 -translate-x-1/2 bottom-[8%]" },
];

/** Phone frame outer box and inner screen box, in px. */
const FRAME_W = 230, FRAME_H = 460, SCREEN_W = 210, SCREEN_H = 440;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type PhoneRefs = { frame: HTMLDivElement | null; video: HTMLDivElement | null; portrait: HTMLDivElement | null; landscape: HTMLDivElement | null; box: HTMLDivElement | null };

/** Applies progress p (0 portrait, 1 landscape) to the phone via transforms and opacity only. */
function applyPhone(r: PhoneRefs, p: number) {
  if (!r.frame || !r.video || !r.box) return;
  const e = easeInOutCubic(clamp01(p));
  const col = r.box.parentElement?.clientWidth ?? 420;
  const endScale = Math.min(1.15, (col - 56) / FRAME_H);
  const scale = 1 + (endScale - 1) * e;
  const angle = -90 * e;
  r.frame.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`;
  // Diagonal-safe cover: the counter-rotated wrapper always contains every corner of the screen.
  const rad = (angle * Math.PI) / 180, c = Math.abs(Math.cos(rad)), s = Math.abs(Math.sin(rad));
  const w = SCREEN_W * c + SCREEN_H * s + 2;
  const h = SCREEN_W * s + SCREEN_H * c + 2;
  r.video.style.width = `${w}px`;
  r.video.style.height = `${h}px`;
  r.video.style.transform = `translate(-50%, -50%) rotate(${-angle}deg)`;
  if (r.portrait) r.portrait.style.opacity = String(1 - clamp01(p / 0.3));
  if (r.landscape) r.landscape.style.opacity = String(clamp01((p - 0.85) / 0.15));
}

function Chips({ items, innerRef, initial, children }: { items: typeof portraitChips; innerRef: (el: HTMLDivElement | null) => void; initial: number; children: ReactNode }) {
  return (
    <div ref={innerRef} className="phone-chips pointer-events-none absolute inset-0" style={{ opacity: initial }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 520" fill="none" aria-hidden="true">{children}</svg>
      {items.map((c) => (
        <div key={c.label} className={`glass-dark absolute ${c.pos} flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-primary-foreground`}>
          <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
          {c.label}
        </div>
      ))}
    </div>
  );
}

const line = (d: string) => <path key={d} d={d} stroke="var(--teal)" strokeDasharray="2 4" strokeWidth="1.3" className="flow-line" />;
const dot = ([x, y]: number[]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--teal)" className="pulse-node" />;

function PhoneVisual() {
  const refs = useRef<PhoneRefs>({ frame: null, video: null, portrait: null, landscape: null, box: null });
  useEffect(() => {
    const r = refs.current;
    const box = r.box;
    const outer = box?.closest<HTMLElement>("[data-hero-pin]");
    const spacer = outer?.querySelector<HTMLElement>("[data-hero-pin-spacer]");
    if (!box || !outer || !spacer) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 720px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0, target = 0, raf = 0, visible = true;
    const measure = () => {
      if (!desktop.matches) { target = 1; return; }
      const extra = spacer.offsetHeight;
      // The hero tucks under the nav by a few px, so the pin starts at its resting offset.
      const top = outer.getBoundingClientRect().top;
      const start = Math.min(0, top + window.scrollY);
      target = extra + start > 0 ? clamp01((start - top) / (extra + start)) : 1;
      outer.dataset.p = target.toFixed(3);
    };
    const tick = () => {
      raf = 0;
      measure();
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0005) current = target;
      applyPhone(r, current);
      if (current !== target && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && visible && !document.hidden && desktop.matches && !reduced.matches) raf = requestAnimationFrame(tick); };
    const setup = () => {
      if (reduced.matches || !desktop.matches) { current = target = 1; applyPhone(r, 1); return; }
      measure(); current = target; applyPhone(r, current);
    };
    setup();
    const io = new IntersectionObserver(([en]) => { visible = Boolean(en?.isIntersecting); kick(); });
    io.observe(outer);
    const onResize = () => { setup(); kick(); };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener("change", onResize); desktop.addEventListener("change", onResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", kick); window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener("change", onResize); desktop.removeEventListener("change", onResize);
    };
  }, []);
  return (
    <div ref={(el) => { refs.current.box = el; }} className="hero-phone-box relative mx-auto h-[520px] w-full max-w-[420px]">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full glow-teal" />
      <Chips items={portraitChips} initial={1} innerRef={(el) => { refs.current.portrait = el; }}>
        {line("M120 92 Q140 92 150 110")}{line("M300 250 Q285 250 272 262")}{line("M125 430 Q140 430 150 410")}
        {[[150, 110], [272, 262], [150, 410]].map(dot)}
      </Chips>
      <Chips items={landscapeChips} initial={0} innerRef={(el) => { refs.current.landscape = el; }}>
        {line("M110 85 Q130 100 130 150")}{line("M330 120 Q315 130 300 150")}{line("M210 440 Q210 410 210 372")}
        {[[130, 152], [300, 152], [210, 370]].map(dot)}
      </Chips>
      <div
        ref={(el) => { refs.current.frame = el; }}
        className="phone-frame absolute left-1/2 top-1/2 rounded-[40px] border-[6px] border-hero-deep bg-hero-deep p-1 shadow-lift ring-1 ring-primary-foreground/15"
        style={{ width: FRAME_W, height: FRAME_H, transform: "translate(-50%, -50%)" }}
      >
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-hero-deep" />
        <div className="relative h-full w-full overflow-hidden rounded-[32px] bg-hero-deep">
          <div
            ref={(el) => { refs.current.video = el; }}
            className="phone-screen-video absolute left-1/2 top-1/2 overflow-hidden bg-hero-deep"
            style={{ width: SCREEN_W, height: SCREEN_H, transform: "translate(-50%, -50%)" }}
          >
            <VideoClip slug={heroPhone.slug} label={`POV clip: ${heroPhone.task}`} placeholder={heroPhone.placeholder} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div data-hero-pin className="relative -mt-[72px]">
    <section data-hero-pin-inner className="hero-pin-inner hero-dark relative hero-fit flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
      <HeroWall slug={heroWall.slug} />
      <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full glow-teal" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center hero-fit-grid gap-12 px-6 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="max-w-[640px]">
          <p className="glass-dark inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary-foreground/90 sm:text-[11px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            EGOCENTRIC DATA FOR PHYSICAL AI
          </p>
          <h1 className="hero-fit-h1 mt-6 text-[42px] font-bold leading-[1.04] text-primary-foreground md:text-[72px]">
            <span className="block">Real hands.</span>
            <span className="block">Real work.</span>
            <span className="block">Real life.</span>
          </h1>
          <p className="hero-fit-sub mt-5 text-xl text-primary-foreground/80 md:text-2xl">
            Training data for <RotatingWord />, captured from the point of view of the person doing the work.
          </p>
          <p className="hero-fit-body mt-5 text-lg text-primary-foreground/70">
            We source, coordinate and quality-check first-person video of genuine work in homes and in commercial and industrial workplaces, through vetted partners across Asia, Africa and Latin America.
          </p>
          <div className="hero-fit-cta mt-8 flex flex-wrap gap-3">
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
          <ul className="hero-fit-proofs mt-10 space-y-3">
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
    <div data-hero-pin-spacer className="hero-pin-spacer" aria-hidden="true" />
    </div>
  );
}
