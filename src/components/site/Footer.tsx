import { Link, useRouterState } from "@tanstack/react-router";
import { Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { features, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

type To = "/ai-teams" | "/vendors" | "/dataset-licensing" | "/quality" | "/faq" | "/contact" | "/privacy" | "/terms" | "/credits";
const cols: { title: string; links: { label: string; to: To }[] }[] = [
  {
    title: "Work with us",
    links: [
      { label: "For AI teams", to: "/ai-teams" },
      { label: "Become our Partner", to: "/vendors" },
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
  const isHome = useRouterState({ select: (s) => s.location.pathname }) === "/";
  return (
    <footer className={cn("bg-navy text-primary-foreground", !isHome && "mt-24")}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo variant="dark" />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">{site.tagline}</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email.value}`} className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal">
                <Mail className="h-4 w-4" aria-hidden="true" /> {site.email.value}
              </a>
            </li>
            {site.phones.map((phone, i) => (
              <li key={phone.tel}>
                <a
                  href={phone.tel}
                  className={`inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal ${i > 0 ? "pl-6" : ""}`}
                >
                  {i === 0 && <Phone className="h-4 w-4" aria-hidden="true" />} {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a href={site.whatsapp.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="me noopener" aria-label="HumanData Labs on LinkedIn" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-teal">
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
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
