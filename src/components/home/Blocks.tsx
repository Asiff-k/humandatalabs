import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories } from "@/content/categories";
import { faq, type FaqItem } from "@/content/faq";
import { site } from "@/content/site";
import { Reveal } from "@/components/site/Reveal";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { cn } from "@/lib/utils";

export const buyerSteps = [
  ["Tell us what you need", "Categories, use case and regions."],
  ["We match qualified partners", "Vetted regional partners with access to the right workplaces."],
  ["Pilot and quality review", "Review a pilot before approving production."],
  ["Delivery of reviewed footage", "Footage is reviewed before it reaches you."],
];
export const vendorSteps = [
  ["Apply with your access", "Share your coverage, team and workplace access."],
  ["Share relevant samples", "Show us footage that reflects your access and recording quality."],
  ["Qualification and pilot review", "We check samples, permissions and a pilot."],
  ["Onboarding and approved production", "Qualified partners receive detailed requirements before approved production."],
];
export function Timeline({ steps }: { steps: string[][] }) {
  return <ol className="text-rows">{steps.map(([title, description], i) => <Reveal as="li" key={title} delay={i * 80}><h3>{title}</h3><p>{description}</p></Reveal>)}</ol>;
}
export function NoGuarantee({ className }: { className?: string }) {
  return <p className={cn("note", className)}>{site.noGuarantee}</p>;
}
export const accepted = ["First-person view from a head-mounted smartphone, angled down toward the hands", "Minimum 1080p", "Hands and fingers visible when handling objects", "Stable footage, good lighting, clean lens", "Real tasks performed naturally, no staging"];
export const notAccepted = ["Chest-mounted, handheld or third-person footage", "Filming customers, sensitive documents, screens or restricted areas", "Recording without written workplace permission and consent"];
export function StandardsCards() {
  return <div><div className="text-rows"><Reveal><h3>Accepted</h3><ul className="space-y-4">{accepted.map(item => <li key={item}>{item}</li>)}</ul></Reveal><Reveal delay={80}><h3>Not accepted</h3><ul className="space-y-4">{notAccepted.map(item => <li key={item}>{item}</li>)}</ul></Reveal></div><p className="note mt-8">{site.onboardingNote}</p></div>;
}
export function CategoryGrid() {
  return <table className="category-table"><tbody>{categories.map(category => <tr key={category.slug}><th scope="row">{category.name}</th><td>{category.tasks}</td></tr>)}</tbody></table>;
}
export function FaqList({ items = faq }: { items?: FaqItem[]; twoCol?: boolean }) {
  return <div className="faq-rows">{items.map(item => <Reveal className="faq-row" key={item.q}><h3>{item.q}</h3><p>{item.a} <PlaceholderPill show={item.placeholder} /></p></Reveal>)}</div>;
}
export function TextLink({ to, children }: { to: "/faq" | "/quality"; children: string }) {
  return <Link to={to} className="inline-flex items-center gap-2 font-medium text-navy hover:text-teal-dark">{children}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>;
}
