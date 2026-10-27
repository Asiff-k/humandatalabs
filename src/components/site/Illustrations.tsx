import { useEffect, useRef, useState, type ReactNode } from "react";
import { regions } from "@/content/regions";
import { worldRows } from "@/content/world-dots";
import { arcPoint, mapArcs, mapHub, projectMap, seededDots } from "@/lib/map-motion";

const N = "var(--navy)";
const T = "var(--teal)";
const TD = "var(--teal-dark)";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 96 80" className="h-20 w-24 shrink-0" fill="none" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
const Node = ({ x, y, r = 3.2, pulse = false }: { x: number; y: number; r?: number; pulse?: boolean }) => (
  <circle cx={x} cy={y} r={r} fill={T} stroke={TD} strokeWidth="0.8" className={pulse ? "pulse-node" : undefined} />
);

export const serviceIllustrations: ReactNode[] = [
  <Frame key="1" label="Head mounted phone capturing a task">
    <circle cx="30" cy="26" r="11" stroke={N} strokeWidth="1.3" />
    <rect x="25" y="10" width="10" height="7" rx="1.5" stroke={N} strokeWidth="1.3" />
    <path d="M35 14 L80 6 M35 14 L80 40" stroke={N} strokeWidth="0.8" strokeDasharray="2 3" />
    <rect x="62" y="44" width="22" height="16" rx="2" stroke={N} strokeWidth="1.2" />
    <Node x={80} y={6} /><Node x={80} y={40} pulse />
  </Frame>,
  <Frame key="2" label="Locations connected on a network">
    <path d="M10 64 Q48 20 86 64" stroke={TD} strokeWidth="1" strokeDasharray="2 3" />
    <path d="M18 70 V48 L28 40 L38 48 V70 Z M58 70 V44 H80 V70" stroke={N} strokeWidth="1.2" />
    <path d="M6 70 H90" stroke={N} strokeWidth="1.3" />
    <Node x={28} y={30} pulse /><Node x={48} y={22} /><Node x={69} y={34} />
  </Frame>,
  <Frame key="3" label="Spec sliders">
    {[20, 40, 60].map((y, i) => (
      <g key={y}>
        <path d={`M12 ${y} H84`} stroke={N} strokeWidth="1.2" strokeLinecap="round" />
        <Node x={[30, 62, 46][i]!} y={y} r={4} pulse={i === 1} />
      </g>
    ))}
  </Frame>,
  <Frame key="4" label="Clip passing review">
    <rect x="10" y="18" width="46" height="34" rx="4" stroke={N} strokeWidth="1.3" />
    <path d="M28 28 L40 35 L28 42 Z" stroke={N} strokeWidth="1.1" />
    <path d="M56 35 H70" stroke={N} strokeWidth="0.8" strokeDasharray="2 3" />
    <circle cx="78" cy="35" r="9" stroke={TD} strokeWidth="1.3" />
    <path d="M74 35 l3 3 l6 -6" stroke={TD} strokeWidth="1.5" strokeLinecap="round" />
  </Frame>,
  <Frame key="5" label="Signed consent document">
    <rect x="22" y="8" width="40" height="56" rx="3" stroke={N} strokeWidth="1.3" />
    {[20, 28, 36].map((y) => <path key={y} d={`M30 ${y} H54`} stroke={N} strokeWidth="0.9" />)}
    <path d="M30 52 q5 -8 9 0 t9 0" stroke={TD} strokeWidth="1.3" />
    <path d="M62 30 Q80 30 84 50" stroke={N} strokeWidth="0.8" strokeDasharray="2 3" />
    <Node x={84} y={52} pulse />
  </Frame>,
  <Frame key="6" label="Organized folder structure">
    <path d="M12 14 H34 L38 20 H84 V66 H12 Z" stroke={N} strokeWidth="1.3" />
    <path d="M26 32 V58 M26 38 H44 M26 48 H44 M26 58 H44" stroke={N} strokeWidth="0.9" strokeDasharray="2 2" />
    <Node x={50} y={38} /><Node x={50} y={48} pulse /><Node x={50} y={58} />
  </Frame>,
];

/** Large cable-stayed bridge line art. */
export function BridgeArt({ className }: { className?: string }) {
  const cables = [40, 80, 120, 160];
  return (
    <svg viewBox="0 0 560 300" className={className} fill="none" role="img" aria-label="Line art of a cable-stayed bridge linking data nodes">
      <path d="M20 250 Q280 120 540 250" stroke={TD} strokeWidth="1.2" strokeDasharray="3 6" className="flow-line" />
      <path d="M0 252 H560" stroke={N} strokeWidth="2.5" strokeLinecap="round" />
      {[180, 380].map((px) => (
        <g key={px}>
          <path d={`M${px} 40 V280`} stroke={N} strokeWidth="4" strokeLinecap="round" />
          {cables.map((c) => (
            <g key={c}>
              <path d={`M${px} 52 L${px - c} 252`} stroke={N} strokeWidth="1" />
              <path d={`M${px} 52 L${px + c} 252`} stroke={N} strokeWidth="1" />
            </g>
          ))}
        </g>
      ))}
      {[60, 180, 280, 380, 500].map((x, i) => (
        <circle key={x} cx={x} cy={[226, 183, 185, 183, 226][i]!} r="6" fill={T} stroke={TD} className="pulse-node" style={{ animationDelay: `${i * 300}ms` }} />
      ))}
    </svg>
  );
}

const landDots = worldRows.slice(0, 35).flatMap((row, j) => [...row].flatMap((c, i) => c === "1" ? [{ x: i * 10 + 5, y: j * 10 + 5 }] : []));
const twinkleDots = seededDots(40, landDots.length);

export function WorldMap({ className, activeRegion, onRegionChange }: {
  className?: string; activeRegion: string | null; onRegionChange: (name: string | null) => void;
}) {
  const clock = useRef(0);
  const wrapper = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [running, setRunning] = useState(false);
  const [reduced, setReduced] = useState(true);
  const selected = regions.find((r) => r.name === activeRegion);
  useEffect(() => {
    const el = wrapper.current, svg = svgRef.current;
    if (!el || !svg) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, last = 0, elapsed = clock.current;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>(".map-arc"));
    const packets = Array.from(svg.querySelectorAll<SVGCircleElement>(".map-packet"));
    const arrivals = Array.from(svg.querySelectorAll<SVGCircleElement>(".map-arrival"));
    const sonar = Array.from(svg.querySelectorAll<SVGCircleElement>(".map-sonar"));
    const twinkles = Array.from(svg.querySelectorAll<SVGCircleElement>(".map-twinkle"));
    const lengths = paths.map((path) => path.getTotalLength());
    const draw = () => {
      paths.forEach((path, i) => {
        const progress = Math.max(0, Math.min(1, (elapsed - i * .18) / .7));
        const highlighted = activeRegion === mapArcs[i]?.region;
        if (progress < 1) {
          path.style.strokeDasharray = `${lengths[i]} ${lengths[i]}`;
          path.style.strokeDashoffset = `${lengths[i] * (1 - progress)}`;
        } else {
          path.style.strokeDasharray = highlighted ? "none" : "3 5";
          path.style.strokeDashoffset = `${-elapsed * 12}`;
        }
      });
      mapArcs.forEach((arc, i) => {
        const start = i * .18 + .7;
        let ripple = 0;
        for (let j = 0; j < 3; j++) {
          const age = elapsed - start - j * 1.4;
          const packet = packets[i * 3 + j];
          if (!packet) continue;
          const phase = ((age % 4.2) + 4.2) % 4.2;
          const point = arcPoint(arc, phase / 4.2);
          packet.setAttribute("cx", String(point.x)); packet.setAttribute("cy", String(point.y));
          packet.style.opacity = age < 0 ? "0" : "0.85";
          if (age >= 4.2 && phase < .8) ripple = Math.max(ripple, 1 - phase / .8);
        }
        const ring = arrivals[i];
        if (ring) { ring.setAttribute("r", String(9 + (1 - ripple) * 13)); ring.style.opacity = String(ripple * .65); }
      });
      sonar.forEach((ring, i) => {
        const phase = ((elapsed + i * 2.4) % 4.8) / 4.8;
        ring.setAttribute("r", String(12 + phase * 25)); ring.style.opacity = String((1 - phase) * .35);
      });
      twinkles.forEach((dot, i) => { dot.style.opacity = String(.06 + .22 * (.5 + .5 * Math.sin(elapsed * (.45 + i % 5 * .08) + i * 2.3))); });
    };
    const tick = (now: number) => {
      elapsed += Math.min((now - last) / 1000, .05); last = now; clock.current = elapsed; draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0;
      const enabled = visible && !document.hidden && !media.matches;
      setRunning(enabled); setReduced(media.matches);
      if (media.matches) paths.forEach((path) => { path.style.strokeDasharray = ""; path.style.strokeDashoffset = "0"; });
      if (enabled) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const io = new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); sync(); });
    io.observe(el); sync();
    document.addEventListener("visibilitychange", sync); media.addEventListener("change", sync);
    return () => { cancelAnimationFrame(frame); io.disconnect(); document.removeEventListener("visibilitychange", sync); media.removeEventListener("change", sync); };
  }, [activeRegion]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      const target = e.target;
      if (target instanceof Element && !wrapper.current?.contains(target) && !target.closest(".region-card")) onRegionChange(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [onRegionChange]);
  const toggle = (name: string) => onRegionChange(activeRegion === name ? null : name);
  return (
    <div ref={wrapper} className={className}>
      <svg ref={svgRef} viewBox={mobile ? "150 60 660 275" : "0 0 900 350"} preserveAspectRatio={mobile ? "none" : "xMidYMid meet"} className="world-map" data-running={running} data-reduced={reduced} role="group" aria-label="World map connecting partner regions in Asia, Africa and Latin America">
        <defs>
          <radialGradient id="region-glow"><stop offset="0%" stopColor="var(--teal)" stopOpacity="0.35" /><stop offset="100%" stopColor="var(--teal)" stopOpacity="0" /></radialGradient>
          <filter id="packet-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2" /></filter>
        </defs>
        {regions.map((r) => { const c = projectMap(r.center); return <circle key={r.name} cx={c.x} cy={c.y} r={r.r} fill="url(#region-glow)" className="map-glow" data-active={activeRegion === r.name} />; })}
        <g fill={N}>{landDots.map((dot, i) => <circle key={i} cx={dot.x} cy={dot.y} r="2.2" opacity="0.16" className={twinkleDots.has(i) ? "map-twinkle" : undefined} />)}</g>
        {mapArcs.map((arc, i) => (
          <g key={arc.key} className="map-connection" data-dimmed={Boolean(activeRegion && activeRegion !== arc.region)}>
            <path d={arc.d} className="map-arc" fill="none" stroke={TD} strokeWidth={activeRegion === arc.region ? 2 : 1.2} strokeDasharray={activeRegion === arc.region ? undefined : "3 5"} />
            {[0, 1, 2].map((j) => <circle key={j} className="map-packet" cx={mapHub.x} cy={mapHub.y} r="2.6" fill={T} stroke={T} strokeWidth="2" />)}
            <circle className="map-arrival" cx={arc.end.x} cy={arc.end.y} r="9" fill="none" stroke={TD} />
          </g>
        ))}
        {regions.map((r) => {
          const c = projectMap(r.center);
          return <g key={r.name} role="button" tabIndex={0} aria-label={`${r.name}: ${r.text}`} aria-pressed={activeRegion === r.name} aria-describedby={activeRegion === r.name ? "region-tooltip" : undefined}
            className="map-region" onPointerEnter={(e) => { if (e.pointerType === "mouse") onRegionChange(r.name); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onRegionChange(null); }}
            onClick={() => toggle(r.name)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(r.name); } else if (e.key === "Escape") onRegionChange(null); }}
            onBlur={() => onRegionChange(null)}>
            <circle cx={c.x} cy={c.y} r={r.r} className="map-hit" fill="transparent" />
            {r.nodes.map((node, ni) => { const p = projectMap(node); return <g key={ni}>
              <circle cx={p.x} cy={p.y} r="9" fill={T} opacity="0.25" />
              <circle cx={p.x} cy={p.y} r="4.5" fill={T} stroke={TD} strokeWidth="1" />
            </g>; })}
          </g>;
        })}
        <g className="map-hub" pointerEvents="none">
          {[0, 1].map((i) => <circle key={i} className="map-sonar" cx={mapHub.x} cy={mapHub.y} r="12" fill="none" stroke={TD} />)}
          <circle cx={mapHub.x} cy={mapHub.y} r="12" fill={T} opacity="0.25" />
          <circle cx={mapHub.x} cy={mapHub.y} r="5.5" fill={T} stroke={TD} strokeWidth="1" />
        </g>
      </svg>
      {selected && <div id="region-tooltip" role="tooltip" className="map-tooltip glass"><strong>{selected.name}</strong><p>{selected.text}</p></div>}
    </div>
  );
}
