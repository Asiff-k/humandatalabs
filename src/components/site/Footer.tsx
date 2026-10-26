import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { features, site } from "@/content/site";
import { Logo } from "./Logo";
import { PlaceholderPill } from "./Placeholder";

type To = "/ai-teams" | "/vendors" | "/dataset-licensing" | "/quality" | "/faq" | "/contact" | "/privacy" | "/terms" | "/credits";
const cols: { title: string; links: { label: string; to: To }[] }[] = [
  {
    title: "Work with us",
    links: [
      { label: "For AI teams", to: "/ai-teams" },
      { label: "For vendors", to: "/vendors" },
      ...(features.datasetLicensing ? [{ label: "Dataset licensing", to: "/dataset-licensing" as const }] : []),
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Quality and compliance", to: "/quality" },
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
    ],
  },
  { title: "Legal", links: [{ label: "Privacy", to: "/privacy" }, { label: "Terms", to: "/terms" }, { label: "Credits", to: "/credits" }] },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo variant="dark" />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">{site.tagline}</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${site.email.value}`} className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal">
                <Mail className="h-4 w-4" aria-hidden="true" /> {site.email.value}
              </a>
              <PlaceholderPill show={site.email.placeholder} onDark />
            </li>
            <li className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-primary-foreground/90">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp {site.whatsapp.value}
              </span>
              <PlaceholderPill show={site.whatsapp.placeholder} onDark />
            </li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-primary-foreground/80 hover:text-primary-foreground">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-6 py-6 font-mono text-xs text-primary-foreground/60">© 2026 HumanData Labs</p>
      </div>
    </footer>
  );
}
