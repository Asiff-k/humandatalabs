import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, MessageSquare, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { features } from "@/content/site";
import { Logo } from "./Logo";
import { pill } from "./pill";
import { cn } from "@/lib/utils";

type NavTo = "/ai-teams" | "/vendors" | "/dataset-licensing" | "/quality" | "/faq";
const links: { label: string; to: NavTo }[] = [
  { label: "For AI teams", to: "/ai-teams" },
  { label: "Become our Partner", to: "/vendors" },
  ...(features.datasetLicensing ? [{ label: "Dataset licensing", to: "/dataset-licensing" as const }] : []),
  { label: "Quality", to: "/quality" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const isHome = useRouterState({ select: (s) => s.location.pathname }) === "/";
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => setPastHero(window.scrollY > window.innerHeight - 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const dark = isHome && !pastHero;
  return (
    <header className="sticky top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className={cn("mx-auto flex h-14 max-w-[960px] items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-colors duration-300", dark ? "glass-dark" : "glass border border-border shadow-soft")}
      >
        <Link to="/" aria-label="HumanData Labs home" className="shrink-0 rounded-full">
          <Logo variant={dark ? "dark" : "light"} className="h-7" />
        </Link>
        <ul className="hidden items-center gap-5 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link to={l.to} className={cn("text-sm font-medium transition-colors", dark ? "text-primary-foreground hover:text-teal" : "text-navy-700 hover:text-teal-dark")} activeProps={{ className: dark ? "text-teal" : "text-teal-dark" }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/contact" className={cn(pill({ variant: dark ? "light" : "primary", size: "sm" }), "hidden lg:inline-flex")}>
          Talk to us <MessageSquare className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden", dark ? "text-primary-foreground hover:bg-primary-foreground/10" : "text-navy hover:bg-accent")}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="top" className="h-full w-full overflow-y-auto border-0 bg-background p-6 [&>button]:hidden">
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
            <ul className="mt-8 flex flex-col gap-1">
              {[...links.filter((l) => l.to !== "/vendors"), { label: "Talk to us", to: "/contact" as const }].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display text-2xl font-semibold text-navy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/ai-teams" hash="inquiry" onClick={() => setOpen(false)} className={cn(pill({ size: "lg" }), "w-full")}>
                Request a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/vendors" onClick={() => setOpen(false)} className={cn(pill({ variant: "secondary", size: "lg" }), "w-full")}>
                Become our Partner
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
