import { AlertTriangle } from "lucide-react";
import { PlaceholderPill } from "./Placeholder";

export type LegalSection = { h: string; p: string[]; placeholder?: boolean };

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-10 pt-16 md:pt-24">
      <div role="note" className="flex items-center gap-3 rounded-2xl border border-dashed border-teal-dark bg-surface px-5 py-4 text-sm font-medium text-navy">
        <AlertTriangle className="h-5 w-5 shrink-0 text-teal-dark" aria-hidden="true" />
        Draft. Needs legal review before launch.
      </div>
      <p className="eyebrow mt-12">Legal</p>
      <h1 className="mt-4 text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">Last updated: {updated}</p>
      <nav aria-label="Contents" className="mt-10 rounded-2xl border border-border bg-card p-6">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm">
          {sections.map((s, i) => (
            <li key={s.h}><a href={`#s${i + 1}`} className="text-teal-dark hover:underline">{s.h}</a></li>
          ))}
        </ol>
      </nav>
      {sections.map((s, i) => (
        <section key={s.h} id={`s${i + 1}`} className="mt-12">
          <h2 className="text-2xl font-semibold">{i + 1}. {s.h}</h2>
          <PlaceholderPill show={s.placeholder === true} className="mt-3" />
          {s.p.map((t) => <p key={t.slice(0, 30)} className="mt-4 leading-relaxed text-navy-700">{t}</p>)}
        </section>
      ))}
    </main>
  );
}
