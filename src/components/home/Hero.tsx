import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Factory, FileCheck2 } from "lucide-react";
import { useEffect, useState } from "react";
import { heroWall } from "@/content/videos";
import { HeroWall, VideoClip } from "@/components/site/VideoMedia";
import { pill } from "@/components/site/pill";

const words = ["Robotics", "Physical AI", "Embodied AI", "Humanoids"];
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setI(value => (value + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, []);
  return <span className="font-semibold text-teal"><span key={words[i]} className="word-in">{words[i]}</span></span>;
}
const proofs = [
  { icon: Factory, text: "Commercial and industrial workplaces only" },
  { icon: BadgeCheck, text: "Verified partners, not anonymous crowds" },
  { icon: FileCheck2, text: "Consent and workplace permission on every recording" },
];
export function Hero() {
  return <section className="hero-dark cinematic-hero">
    <HeroWall slug={heroWall.slug} />
    <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="hero-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="site-wrap hero-content">
      <h1 className="hero-headline">
        <span className="hero-first-line"><span>Real hands.</span><span className="hero-inline-media" aria-hidden="true"><VideoClip slug="01-assembly" label="Small-part assembly" /></span></span>
        <span className="hero-second-line">Real workplaces.</span>
      </h1>
      <p className="hero-support">Training data for <RotatingWord />, recorded head-mounted while people do genuine work in commercial and industrial workplaces, and checked before it reaches your model.</p>
      <div className="hero-actions">
        <Link to="/ai-teams" search={{ category: "" }} hash="inquiry" className={pill({ variant: "light", size: "lg" })}>Request a dataset <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <Link to="/vendors" className={pill({ variant: "outlineLight", size: "lg" })}>Apply as a vendor partner <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
      <ul className="hero-proofs">{proofs.map(proof => <li key={proof.text}><proof.icon aria-hidden="true" />{proof.text}</li>)}</ul>
    </div>
  </section>;
}
