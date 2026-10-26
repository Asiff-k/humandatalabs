import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { pill } from "./pill";
import { cn } from "@/lib/utils";

const links = [
  { label: "Samples", to: "/samples" as const, hash: undefined as string | undefined },
  { label: "How it works", to: "/" as const, hash: "how-it-works" },
  { label: "Network", to: "/" as const, hash: "network" },
  { label: "About", to: "/about" as const },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex h-14 max-w-[960px] items-center justify-between gap-4 rounded-full border border-border pl-5 pr-2 shadow-soft"
      >
        <Link to="/" aria-label="HumanData Labs home" className="shrink-0 rounded-full">
          <Logo variant="light" className="h-7" />
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                className="text-sm font-medium text-navy-700 transition-colors hover:text-teal-dark"
                activeOptions={{ includeHash: true }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/partners" className="text-sm font-medium text-navy hover:text-teal-dark">
            Partner with us
          </Link>
          <Link to="/" hash="contact" className={pill({ size: "sm" })}>
            Book a call <Phone className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-accent md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="top" className="h-full w-full border-0 bg-background p-6 [&>button]:hidden">
            <div className="flex items-center justify-between">
              <SheetTitle asChild>
                <span>
                  <Logo variant="light" className="h-7" />
                </span>
              </SheetTitle>
              <SheetClose className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-accent" aria-label="Close menu">
                <X className="h-5 w-5" />
              </SheetClose>
            </div>
            <ul className="mt-10 flex flex-col gap-1">
              {[...links, { label: "Partner with us", to: "/partners" as const }].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    {...("hash" in l && l.hash ? { hash: l.hash } : {})}
                    onClick={() => setOpen(false)}
                    className="block border-b border-border py-4 font-display text-2xl font-semibold text-navy"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/" hash="contact" onClick={() => setOpen(false)} className={cn(pill({ size: "lg" }), "w-full")}>
                Book a call <Phone className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/partners" onClick={() => setOpen(false)} className={cn(pill({ variant: "secondary", size: "lg" }), "w-full")}>
                Become a capture partner
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
