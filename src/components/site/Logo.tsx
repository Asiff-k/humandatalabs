import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const availableLogos = import.meta.glob("/public/brand/logo-horizontal-*.png", { eager: true, query: "?url", import: "default" });

export function BridgeIcon({ className, dark = false }: { className?: string; dark?: boolean }) {
  const line = dark ? "var(--surface)" : "var(--navy)";
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden="true" fill="none">
      <path d="M4 26 Q20 14 36 26" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="1.5 2.5" />
      <path d="M2 27h36" stroke={line} strokeWidth="2" strokeLinecap="round" />
      <path d="M20 4v23" stroke={line} strokeWidth="2.6" strokeLinecap="round" />
      {[6, 11, 15].map((x) => (
        <g key={x}>
          <path d={`M20 6 L${x} 27`} stroke={line} strokeWidth="1" />
          <path d={`M20 6 L${40 - x} 27`} stroke={line} strokeWidth="1" />
        </g>
      ))}
      <circle cx="8" cy="22.4" r="2" fill="var(--teal)" />
      <circle cx="20" cy="19.5" r="2" fill="var(--teal)" />
      <circle cx="32" cy="22.4" r="2" fill="var(--teal)" />
    </svg>
  );
}

export function Logo({ variant = "light", className }: { variant?: "light" | "dark"; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // The image may fail before hydration attaches onError; check it explicitly.
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const dark = variant === "dark";
  if (!failed && availableLogos[`/public/brand/logo-horizontal-${variant}.png`]) {
    return (
      <img
        ref={ref}
        src={`/brand/logo-horizontal-${variant}.png`}
        alt="HumanData Labs"
        className={cn("h-8 w-auto", className)}
        onError={() => setFailed(true)}
        width={160}
        height={32}
      />
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-2", className)} aria-label="HumanData Labs">
      <BridgeIcon className="h-7 w-auto" dark={dark} />
      <span className={cn("font-display text-lg font-bold tracking-tight", dark ? "text-primary-foreground" : "text-navy")}>
        HumanData
        <span className={cn("ml-1 text-xs font-semibold tracking-[0.18em]", dark ? "text-teal" : "text-teal-dark")}>LABS</span>
      </span>
    </span>
  );
}
