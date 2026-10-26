import type { ReactNode } from "react";
import { BridgeArt } from "./Illustrations";
import { SitePhoto } from "./SitePhoto";
import type { SiteImage } from "@/content/images";

export function PageHero({ eyebrow, title, sub, children, image }: { eyebrow: string; title: string; sub?: string; children?: ReactNode; image?: SiteImage }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-12 pt-16 md:pt-24 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.05] md:text-[60px]">{title}</h1>
        {sub && <p className="mt-6 max-w-xl text-lg text-muted-foreground">{sub}</p>}
        {children}
      </div>
      {image ? <SitePhoto image={image} priority /> : <BridgeArt className="w-full" />}
    </section>
  );
}

export function IconCards({ items }: { items: { icon: React.ComponentType<{ className?: string }>; t: string; d: string }[] }) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <div key={x.t} className="card-hover rounded-3xl border border-border bg-card p-6 shadow-soft">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <x.icon className="h-5 w-5 text-teal-dark" aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">{x.t}</h3>
          <p className="mt-2 text-[15px] text-muted-foreground">{x.d}</p>
        </div>
      ))}
    </div>
  );
}

export const pageSection = "mx-auto max-w-6xl px-6 py-16";
export const formCard = "rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8";
