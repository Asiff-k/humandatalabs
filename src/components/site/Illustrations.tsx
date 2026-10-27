import type { ReactNode } from "react";
import { hub, regions } from "@/content/regions";
import { WORLD_COLS, worldRows } from "@/content/world-dots";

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

/** Dotted world map with region glows, nodes and arcs from the hub to each region node. */
export function WorldMap({ className }: { className?: string }) {
  const cell = 10;
  const rows = worldRows.slice(0, 35);
  const w = WORLD_COLS * cell;
  const h = rows.length * cell;
  const project = ([lon, lat]: [number, number]) => ({ x: ((lon + 180) / 4) * cell, y: ((80 - lat) / 3.9) * cell });
  const hubPoint = project(hub);
  const arcTargets = regions.flatMap((r) => r.nodes.map((n) => ({ key: `${r.name}-${n[0]}-${n[1]}`, node: n })));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-label="World map connecting partner regions in Asia, Africa and Latin America">
      <defs>
        <radialGradient id="region-glow">
          <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--teal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {regions.map((r) => {
        const c = project(r.center);
        return <circle key={r.name} cx={c.x} cy={c.y} r={r.r} fill="url(#region-glow)" />;
      })}
      <g fill="var(--navy)" opacity="0.16">
        {rows.flatMap((r, j) =>
          [...r].map((c, i) => (c === "1" ? <circle key={`${i}-${j}`} cx={i * cell + 5} cy={j * cell + 5} r={2.2} /> : null)),
        )}
      </g>
      {arcTargets.map((target, i) => {
        const q = project(target.node);
        const mx = (hubPoint.x + q.x) / 2;
        const my = (hubPoint.y + q.y) / 2;
        const lift = Math.max(18, 0.22 * Math.hypot(q.x - hubPoint.x, q.y - hubPoint.y));
        const cy = Math.max(6, my - lift);
        return <path key={target.key} d={`M${hubPoint.x} ${hubPoint.y} Q${mx} ${cy} ${q.x} ${q.y}`} fill="none" stroke={TD} strokeWidth="1.2" strokeDasharray="3 5" className="flow-line" style={{ animationDelay: `${i * 120}ms` }} />;
      })}
      {regions.flatMap((r, ri) =>
        r.nodes.map((n, ni) => {
          const p = project(n);
          return (
            <g key={`${r.name}-${ni}`}>
              <circle cx={p.x} cy={p.y} r="9" fill={T} opacity="0.25" className="pulse-node" style={{ animationDelay: `${(ri * 3 + ni) * 220}ms` }} />
              <circle cx={p.x} cy={p.y} r="4.5" fill={T} stroke={TD} strokeWidth="1" />
            </g>
          );
        }),
      )}
      <g>
        <circle cx={hubPoint.x} cy={hubPoint.y} r="12" fill={T} opacity="0.25" className="pulse-node" />
        <circle cx={hubPoint.x} cy={hubPoint.y} r="5.5" fill={T} stroke={TD} strokeWidth="1" />
      </g>
    </svg>
  );
}
