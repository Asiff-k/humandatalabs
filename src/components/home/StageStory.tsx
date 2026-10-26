import { useState } from "react";
import { Check, Folder, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderPill } from "@/components/site/Placeholder";
import { processExample } from "@/content/process";
import { site } from "@/content/site";

const ai = ["Tell us what you need", "We match qualified partners", "Pilot and quality review", "Delivery of reviewed footage"];
const vendor = ["Apply with your access", "Share relevant samples", "Qualification and pilot review", "Onboarding and approved production"];
const labels = { ai: ["Brief", "Partners", "Review", "Delivery"], vendor: ["Apply", "Samples", "Qualification", "Onboarding"] };
const checks = ["Hands visible", "Stable", "Good light", "Workplace permission", "Consent", "No customers on camera"];

function Fragment({ path, stage }: { path: "ai" | "vendor"; stage: number }) {
  return <div className="interface-fragment" data-ui>
    <div className="fragment-top"><FileCheck2 aria-hidden="true" /><span>{labels[path][stage]}</span><PlaceholderPill show={processExample.placeholder} onDark /></div>
    {stage === 0 && <><p className="fragment-title">{path === "ai" ? "Collection brief" : "Workplace access"}</p><p>Categories</p><div className="fragment-chips">{processExample.categories.map(value => <span key={value}>{value}</span>)}</div><p>Regions</p><div className="fragment-chips">{processExample.regions.map(value => <span key={value}>{value}</span>)}</div><p className="fragment-line">{path === "ai" ? `Use case: ${processExample.useCase}` : "Written workplace permission: Available"}</p></>}
    {stage === 1 && <><p className="fragment-title">{path === "ai" ? "Qualified partner match" : "Relevant sample review"}</p>{(path === "ai" ? processExample.partners : processExample.samples).map(row => <div className="fragment-line" key={row}><p>{row}</p><p className="fragment-note">{path === "ai" ? "Automotive · Site permission on file" : "Head-mounted · Permission documented"}</p></div>)}</>}
    {stage === 2 && <><p className="fragment-title">{path === "ai" ? "Clip quality review" : "Qualification and pilot"}</p><ul className="fragment-checks">{checks.map(check => <li key={check}><Check aria-hidden="true" />{check}</li>)}</ul><span className="fragment-status">Accepted</span></>}
    {stage === 3 && <><p className="fragment-title">{path === "ai" ? "Reviewed delivery" : "Approved production"}</p><p className="fragment-line"><Folder aria-hidden="true" /> {processExample.folder}</p>{processExample.clips.map(row => <div className="fragment-line fragment-file" key={row}><span>{row}</span><span className="fragment-note">Reviewed</span></div>)}{path === "vendor" && <p className="fragment-note">Detailed requirements shared during onboarding.</p>}</>}
  </div>;
}

export function StageStory() {
  const [path, setPath] = useState<"ai" | "vendor">("ai");
  const [stage, setStage] = useState(0);
  const clauses = path === "ai" ? ai : vendor;
  return <section id="how-it-works" className="editorial-section stage-story">
    <div className="site-wrap stage-paths">{(["ai", "vendor"] as const).map(value => <Button variant="link" key={value} aria-pressed={path === value} onClick={() => { setPath(value); setStage(0); }}>{value === "ai" ? "For AI teams" : "For vendor partners"}</Button>)}</div>
    <div className="stage-fields">
      <div className="stage-clause" aria-live="polite"><h2 key={`${path}-${stage}`} className={`section-title stage-crossfade stage-clause-${path}-${stage}`}>{clauses[stage]}</h2></div>
      <div className="stage-proof"><div key={`${path}-${stage}`} className="stage-crossfade"><Fragment path={path} stage={stage} /></div></div>
      <div className="stage-control site-wrap">
        <input type="range" min="0" max="3" step="1" value={stage} onChange={event => setStage(Number(event.target.value))} aria-label="Collection stage" aria-valuetext={clauses[stage]} data-stage={stage} />
        <ol className="stage-labels">{labels[path].map(label => <li key={label}>{label}</li>)}</ol>
      </div>
    </div>
    {path === "vendor" && <p className="site-wrap stage-disclaimer">{site.noGuarantee}</p>}
  </section>;
}