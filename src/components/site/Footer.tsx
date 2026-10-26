import { Link } from "@tanstack/react-router";
import { features, site } from "@/content/site";
import { videos, videoCredits } from "@/content/videos";
import { PlaceholderPill } from "./Placeholder";
import { pill } from "./pill";

type To = "/ai-teams" | "/vendors" | "/dataset-licensing" | "/quality" | "/faq" | "/privacy" | "/terms";
const links: { label: string; to: To }[] = [
  { label: "For AI teams", to: "/ai-teams" }, { label: "For vendors", to: "/vendors" },
  ...(features.datasetLicensing ? [{ label: "Dataset licensing", to: "/dataset-licensing" as const }] : []),
  { label: "Quality", to: "/quality" }, { label: "FAQ", to: "/faq" }, { label: "Privacy", to: "/privacy" }, { label: "Terms", to: "/terms" },
];
export function Footer() {
  const credits = videoCredits(videos);
  return <footer className="invitation-footer">
    <div className="site-wrap footer-top"><div><p className="footer-invitation">Tell us what<br />to capture.</p><Link to="/contact" className={pill({ variant: "light", size: "lg", className: "mt-8" })}>Talk to us</Link></div><div className="footer-links"><ul>{links.map(link => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul><p className="footer-email"><a href={`mailto:${site.email.value}`}>{site.email.value}</a><PlaceholderPill show={site.email.placeholder} onDark /></p></div></div>
    <div className="site-wrap footer-meta"><span>© 2026 HumanData Labs</span>{credits && <span>{credits}</span>}</div>
    <div className="footer-wordmark" aria-hidden="true">HumanData</div>
  </footer>;
}
