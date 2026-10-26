import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { categories } from "@/content/categories";
import { faq } from "@/content/faq";
import { features, site } from "@/content/site";
import { Reveal } from "@/components/site/Reveal";
import { DomeShowcase } from "@/components/site/DomeShowcase";
import { pill } from "@/components/site/pill";
import { FaqList, TextLink } from "./Blocks";
import { Poster } from "./Poster";
import { StageStory } from "./StageStory";

export function PovWall() {
  return <section id="tasks" className="editorial-section"><div className="site-wrap"><Reveal><h2 className="section-title">Every angle of the work</h2></Reveal><DomeShowcase /></div></section>;
}
const services = [
  { title: "Fresh commercial POV collection", text: "New head-mounted recordings of workers doing genuine tasks in their normal workplace. Hands stay in frame, sites give written permission, everyone on camera consents, and every clip is reviewed before we accept it.", slug: "04-packing", show: true },
  { title: "Existing dataset licensing", text: "We review first-person footage that already exists for non-exclusive commercial licensing. Origin, consent and the right to license onward are verified first. Licensed footage is never presented as newly recorded.", slug: "06-inspection", show: features.datasetLicensing },
  { title: "Partner network and operations", text: "We qualify and onboard regional collection partners, check site permission and consent, coordinate collection, run quality control and deliver reviewed footage. You deal with one accountable team.", slug: "09-kitchen-prep", show: true },
];
export function WhatWeDo() {
  return <section id="what-we-do" className="editorial-section supply-story site-wrap">
    <div className="supply-axis"><Reveal><h2 className="section-title">How we supply<br />the data</h2></Reveal></div>
    <div className="supply-rows">{services.filter(row => row.show).map(row => <article key={row.title} className={`supply-row supply-${row.slug}`}><Reveal className="supply-copy"><h3>{row.title}</h3><p>{row.text}</p></Reveal><Reveal delay={80} className="supply-picture"><Poster slug={row.slug} /></Reveal></article>)}</div>
  </section>;
}
export function Environments() {
  return <section id="environments" className="editorial-section site-wrap environments-story">
    <Reveal><h2 className="display-title environment-heading"><span>Fourteen workplaces.</span><span>No homes.</span></h2></Reveal>
    <div className="environment-proof"><Reveal className="environment-picture" delay={160}><Poster slug="07-sewing" /></Reveal><Reveal className="environment-table" delay={80}><span className="table-label">Categories</span><table><caption className="sr-only">Commercial workplace categories and example tasks</caption><tbody>{categories.map(category => <tr key={category.slug}><th scope="row">{category.name}</th><td>{category.tasks}</td></tr>)}</tbody></table></Reveal></div>
  </section>;
}
export const HowItWorks = StageStory;
const accept = ["We accept head-mounted footage angled toward the hands,", "at least 1080p, steady and well lit,", "of real tasks done naturally,", "with written workplace permission and consent from everyone on camera."];
const refuse = ["We refuse chest-mounted, handheld and third-person footage,", "recordings in homes, customers on camera,", "screens, documents and restricted areas."];
export function Standards() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive(value => (value + 1) % (accept.length + refuse.length)), 2000);
    return () => clearInterval(timer);
  }, []);
  return <section id="standards" className="editorial-section site-wrap standards-story"><Reveal><h2 className="section-title">What we accept,<br />and what we don't</h2></Reveal><Reveal delay={80} className="standards-statements"><p>{accept.map((phrase, i) => <span key={phrase} className={active === i ? "lit" : ""}>{phrase} </span>)}</p><p>{refuse.map((phrase, i) => <span key={phrase} className={active === i + accept.length ? "lit" : ""}>{phrase} </span>)}</p></Reveal><p className="note mt-8">{site.onboardingNote}</p></section>;
}
export function Regions() {
  return <section id="regions" className="editorial-section site-wrap regions-story"><Reveal><h2 className="section-title">Partners across<br />three regions</h2></Reveal><div className="regions-body"><ul className="note"><li>Asia</li><li>Africa</li><li>Latin America</li></ul><Reveal delay={80}><div className="regions-paragraph"><Poster slug="02-fastening" /><p>We work with vetted collection partners across Asia, Africa and Latin America. Each partner is qualified before production, checks site permission and consent, and records to the same standards, so footage from different regions arrives consistent. Eligibility varies by project.</p></div></Reveal></div></section>;
}
export function AudienceCards() {
  return <section className="closing-choice"><div className="site-wrap closing-inner"><h2><span>Need data,</span><span>or have a team?</span></h2><div className="closing-centre"><div className="closing-actions"><Link to="/ai-teams" search={{ category: "" }} hash="inquiry" className={pill({ variant: "light", size: "lg" })}>Request a dataset</Link><span>or</span><Link to="/vendors" className={pill({ variant: "outlineLight", size: "lg" })}>Apply as a vendor partner</Link></div><div className="closing-notes">{features.datasetLicensing && <p><Link to="/dataset-licensing">Own first-person footage already? Submit it for licensing review.</Link></p>}<p>{site.noGuarantee}</p></div></div></div></section>;
}
export const homeFaq = faq.slice(0, 6);
export function FaqPreview() {
  return <section id="faq" className="editorial-section site-wrap"><div className="faq-heading-row"><h2 className="section-title">Common questions</h2></div><FaqList items={homeFaq} /><div className="mt-12"><TextLink to="/faq">All questions</TextLink></div></section>;
}
