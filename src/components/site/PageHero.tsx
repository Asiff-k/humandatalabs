import type { ReactNode } from "react";
import { BridgeArt } from "./Illustrations";

export function PageHero({ title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode }) {
  return <section className="page-hero site-wrap"><div><h1 className="display-title">{title}</h1>{sub && <p className="mt-8 max-w-xl">{sub}</p>}{children}</div><BridgeArt className="w-full" /></section>;
}
export function IconCards({ items }: { items: { icon: React.ComponentType<{ className?: string }>; t: string; d: string }[] }) {
  return <div className="text-rows">{items.map(item => <div key={item.t}><h3>{item.t}</h3><p>{item.d}</p></div>)}</div>;
}
export const pageSection = "site-wrap editorial-section";
export const formCard = "form-surface";
