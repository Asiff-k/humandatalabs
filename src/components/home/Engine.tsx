import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";
import {
  engineCopy,
  engineLayers,
  pipelineCopy,
  pipelineStages,
  scopeCta,
  tickerCopy,
  tickerItems,
} from "@/content/engine";
import { site } from "@/content/site";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { pill } from "@/components/site/pill";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-6xl px-6";
const section = "relative py-20 md:py-28";
const darkEyebrow = "font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal";

/* ---------- Activity ticker ---------- */

function TickerRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="ticker-row">
      <div className="ticker-track" data-reverse={reverse}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} className="ticker-group" aria-hidden={copy || undefined}>
            {items.map((item) => (
              <li
                key={item}
                className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-navy"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ActivityTicker() {
  const half = Math.ceil(tickerItems.length / 2);
  return (
    <section
      aria-labelledby="ticker-title"
      className="overflow-hidden border-y border-border bg-surface py-12"
    >
      <Reveal
        className={cn(
          wrap,
          "flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6",
        )}
      >
        <p id="ticker-title" className="eyebrow">
          {tickerCopy.eyebrow}
        </p>
        <p className="text-xs text-muted-foreground">{tickerCopy.note}</p>
      </Reveal>
      <div className="ticker mt-7 space-y-3">
        <TickerRow items={tickerItems.slice(0, half)} />
        <TickerRow items={tickerItems.slice(half)} reverse />
      </div>
    </section>
  );
}

/* ---------- Data engine ---------- */

const plate = { x: 185, halfWidth: 165, halfHeight: 82, depth: 16, baseY: 300, gap: 96 };

function EnginePlates({ active }: { active: number | null }) {
  const { x, halfWidth: w, halfHeight: h, depth } = plate;
  return (
    <svg
      viewBox="0 0 490 416"
      role="img"
      aria-label={engineCopy.diagramLabel}
      className="mx-auto w-full max-w-[520px]"
    >
      {engineLayers.map((layer, i) => {
        const y = plate.baseY - i * plate.gap;
        return (
          <g
            key={layer.title}
            className="engine-plate"
            data-active={active === i}
            data-dimmed={active !== null && active !== i}
          >
            <g className="engine-float" style={{ animationDelay: `${i * -1.6}s` }}>
              <path
                className="engine-side-left"
                d={`M${x - w} ${y}L${x} ${y + h}v${depth}L${x - w} ${y + depth}Z`}
              />
              <path
                className="engine-side-right"
                d={`M${x + w} ${y}L${x} ${y + h}v${depth}L${x + w} ${y + depth}Z`}
              />
              <path
                className="engine-top"
                d={`M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`}
              />
              <path
                className="engine-inset"
                d={`M${x} ${y - h * 0.8}L${x + w * 0.8} ${y}L${x} ${y + h * 0.8}L${x - w * 0.8} ${y}Z`}
              />
              <path className="engine-leader" d={`M${x + w} ${y}h28`} />
              <text className="engine-label" x={x + w + 36} y={y + 6}>
                {layer.title.toUpperCase()}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function DataEngine() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const active = hovered ?? focused;
  return (
    <section
      id="data-engine"
      aria-labelledby="data-engine-title"
      className={cn(
        section,
        "overflow-hidden bg-gradient-to-b from-hero-deep to-navy text-primary-foreground",
      )}
    >
      <div className="pointer-events-none absolute inset-0 media-grid opacity-50" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[520px] w-[520px] rounded-full glow-teal" />
      <div className={cn(wrap, "relative")}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className={cn(darkEyebrow, "mb-4")}>{engineCopy.eyebrow}</p>
            <h2
              id="data-engine-title"
              className="text-3xl font-bold text-primary-foreground md:text-[44px] md:leading-[1.1]"
            >
              {engineCopy.title}
            </h2>
            <p className="mt-4 max-w-lg text-lg text-primary-foreground/75">{engineCopy.text}</p>
          </Reveal>
          <Reveal delay={80}>
            <EnginePlates active={active} />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {engineLayers.map((layer, i) => (
            <Reveal key={layer.title} delay={i * 80}>
              <div
                role="group"
                aria-labelledby={`engine-layer-${i}`}
                tabIndex={0}
                data-active={active === i}
                className="engine-card glass-dark h-full rounded-3xl p-7"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHovered(i);
                }}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setFocused(i)}
                onBlur={() => setFocused(null)}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className={darkEyebrow}>{layer.label}</p>
                  <layer.icon className="h-5 w-5 text-teal" aria-hidden="true" />
                </div>
                <h3
                  id={`engine-layer-${i}`}
                  className="mt-4 text-xl font-semibold text-primary-foreground"
                >
                  {layer.title}
                </h3>
                <p className="mt-2 text-[15px] text-primary-foreground/75">{layer.text}</p>
                <ul className="mt-5 space-y-2.5 border-t border-primary-foreground/10 pt-5">
                  {layer.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm text-primary-foreground/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Data pipeline ---------- */

const STAGE_MS = 2200;
const TICK_MS = 50;

/** Cycles through the stages; `active` is -1 under reduced motion until a stage is picked. */
function usePipelineLoop(count: number) {
  const ref = useRef<HTMLOListElement>(null);
  const elapsed = useRef(0);
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = inView && !hovered && !focused && !reduced;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      setActive(media.matches ? -1 : 0);
      elapsed.current = 0;
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Short ticks keep the time already spent on a stage, so a pause resumes in step with its bar.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      elapsed.current += now - last;
      last = now;
      if (elapsed.current < STAGE_MS - TICK_MS / 2) return;
      elapsed.current = 0;
      setActive((current) => (current + 1) % count);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [playing, count]);

  const jump = (index: number) => {
    elapsed.current = 0;
    setActive(index);
    setRun((value) => value + 1);
  };

  return { ref, active, run, reduced, playing, jump, setHovered, setFocused };
}

export function DataPipeline() {
  const { ref, active, run, reduced, playing, jump, setHovered, setFocused } = usePipelineLoop(
    pipelineStages.length,
  );
  return (
    <section id="pipeline" className={section}>
      <div className={wrap}>
        <SectionHeader
          eyebrow={pipelineCopy.eyebrow}
          title={pipelineCopy.title}
          subtitle={pipelineCopy.subtitle}
        />
        <Reveal className="mt-14">
          <ol
            ref={ref}
            className="pipe"
            data-playing={playing}
            style={{ "--stage-ms": `${STAGE_MS}ms` } as CSSProperties}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
          >
            {pipelineStages.map((stage, i) => {
              const done = reduced || i < active;
              const state = i === active ? "active" : done ? "done" : "future";
              return (
                <li key={stage.title} className="pipe-stage" data-state={state}>
                  {i < pipelineStages.length - 1 && (
                    <span className="pipe-rail" aria-hidden="true">
                      <span className="pipe-rail-fill" data-filled={done} />
                    </span>
                  )}
                  <button
                    type="button"
                    className="pipe-node"
                    aria-label={`Show stage ${i + 1}: ${stage.title}`}
                    aria-current={state === "active" ? "step" : undefined}
                    onClick={() => jump(i)}
                  >
                    <stage.icon className="h-6 w-6" aria-hidden="true" />
                    {done && (
                      <span className="pipe-done" aria-hidden="true">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                  <div className="pipe-card">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">
                      Stage {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{stage.title}</h3>
                    <p className="mt-2 text-[15px] text-muted-foreground">{stage.text}</p>
                    <span className="pipe-bar" aria-hidden="true">
                      <span key={`${state}-${run}`} className="pipe-bar-fill" />
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */

export function ScopeCta() {
  return (
    <section aria-labelledby="scope-cta-title" className={section}>
      <div className={wrap}>
        <Reveal className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-hero-deep to-navy px-6 py-14 text-primary-foreground sm:px-10 md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0 media-grid opacity-50" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full glow-teal" />
          <div className="relative max-w-2xl">
            <p className={cn(darkEyebrow, "mb-4")}>{scopeCta.eyebrow}</p>
            <h2
              id="scope-cta-title"
              className="text-3xl font-bold text-primary-foreground md:text-[44px] md:leading-[1.1]"
            >
              {scopeCta.title}
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/75">{scopeCta.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/ai-teams"
                hash="inquiry"
                className={pill({ variant: "onDark", size: "lg" })}
              >
                {scopeCta.primary} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/vendors"
                hash="apply"
                className={pill({ variant: "outlineLight", size: "lg" })}
              >
                {scopeCta.secondary}
              </Link>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <a
                href={`mailto:${site.email.value}`}
                className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> {site.email.value}
              </a>
              <PlaceholderPill show={site.email.placeholder} onDark />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
