import { Link } from "@tanstack/react-router";
import { Linkedin, Mail } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./Logo";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" as const },
      { label: "Partners", to: "/partners" as const },
      { label: "Contact", to: "/" as const, hash: "contact" },
    ],
  },
  {
    title: "Data",
    links: [
      { label: "Samples", to: "/samples" as const },
      { label: "How it works", to: "/" as const, hash: "how-it-works" },
      { label: "Network", to: "/" as const, hash: "network" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" as const },
      { label: "Terms", to: "/terms" as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo variant="dark" />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            Egocentric video datasets for robotics, embodied AI and video models.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href={`mailto:${site.email.value}`} className="inline-flex items-center gap-2 text-sm text-primary-foreground/90 hover:text-teal">
              <Mail className="h-4 w-4" aria-hidden="true" /> {site.email.value}
            </a>
            <a
              href={site.linkedin.value}
              aria-label="HumanData Labs on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/20 hover:border-teal hover:text-teal"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} {...("hash" in l && l.hash ? { hash: l.hash } : {})} className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                    {l.label}
                  </Link>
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
