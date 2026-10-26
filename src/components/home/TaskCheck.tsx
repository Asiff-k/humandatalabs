import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { matchTask } from "@/content/categories";
import { Button } from "@/components/ui/button";
import { pill } from "@/components/site/pill";
import { Reveal } from "@/components/site/Reveal";

const examples = ["pipe fitting in a workshop", "order picking in a warehouse", "food prep in a restaurant kitchen"];

export function TaskCheck() {
  const [task, setTask] = useState("tire change in a repair shop");
  const input = useRef<HTMLInputElement>(null);
  const result = matchTask(task);
  return <section className="editorial-section task-check">
    <div className="site-wrap">
      <h2 className="sr-only">Check whether we capture your task</h2>
      <Reveal>
        <div className="task-input-wrap" data-ui data-long={task.length > 27}>
          <input ref={input} aria-label="Describe a task you need captured" value={task} onChange={event => setTask(event.target.value)} className="task-input" size={Math.max(1, task.length)} />
          <span className="task-caret" aria-hidden="true" />
        </div>
      </Reveal>
      <Reveal delay={80} className="task-answer" >
        <div data-ui aria-live="polite">
          {result.kind === "matched" ? <dl className="task-facts">
            <div><dt>Category</dt><dd>{result.category.name}<span className="capture-status">We capture this</span></dd></div>
            <div><dt>Camera</dt><dd>Head-mounted, angled toward the hands</dd></div>
            <div><dt>Regions</dt><dd>Asia, Africa, Latin America</dd></div>
          </dl> : <p>{result.kind === "home" ? "We don't record in homes. Try the same task in a commercial setting, like a hotel laundry or a restaurant kitchen." : "We'd need to check this one. Send a request and we'll tell you if a partner can capture it."}</p>}
          <Link to="/ai-teams" search={{ category: result.kind === "matched" ? result.category.slug : "" }} hash="inquiry" className={pill({ className: "mt-8" })}>Request this dataset</Link>
        </div>
      </Reveal>
      <div className="task-examples">{examples.map(example => <Button key={example} variant="link" onClick={() => { setTask(example); input.current?.focus(); }}>{example}</Button>)}</div>
    </div>
  </section>;
}