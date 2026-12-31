"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { EXAMS, slug } from "@/lib/exams";
import { useBank } from "@/lib/bank";
import { isRight } from "@/lib/engine";
import { useReady, useStore } from "@/lib/store";
import QuestionView from "./QuestionView";
import Text from "./Text";
import { LoadError, Loading } from "./Status";

export default function Results({ code }: { code: string }) {
  const id = useSearchParams().get("id"), e = EXAMS[code], ready = useReady(), store = useStore(), { bank, error, retry } = useBank(code);
  const [show, setShow] = useState<"wrong" | "flagged" | "all">("wrong");
  if (error) return <LoadError retry={retry} />;
  if (!ready || !bank) return <Loading />;
  const a = store.attempts.find((x) => x.id === id && x.exam === code);
  if (!a) return <div className="card"><h1>Result not found</h1><p>It may be saved in a different browser. You can move progress between devices from the Backup page.</p><Link className="btn" href={`/${slug(code)}`}>Back to {code}</Link></div>;
  const rows = a.items.map((it, i) => ({ it, i, q: bank.byId.get(it.q) })).filter((r) => r.q).map((r) => ({ ...r, q: r.q!, ok: isRight(r.q!, a.answers[r.i]) }));
  const list = rows.filter((r) => (show === "all" ? true : show === "wrong" ? !r.ok : a.flags.includes(r.i)));
  const count = { wrong: rows.filter((r) => !r.ok).length, flagged: a.flags.length, all: rows.length };
  const weak = a.domains.filter((d) => d.total).sort((x, y) => x.right / x.total - y.right / y.total)[0];
  const weakName = e.domains.find((d) => d.id === weak?.id)?.name;
  return (
    <>
      <p className="code">{code}</p><h1>{a.learn ? "Learn mode finished" : a.pass ? "You’d likely pass" : "Not at the pass mark yet"}</h1>
      <div className="score"><span className="big">{a.score}</span><span>estimated score, pass mark {e.passing}<br /><span className="muted">{a.right} of {a.total} scored questions correct{a.learn ? "" : ` in ${Math.round(a.seconds / 60)} min`}</span></span></div>
      <p className="muted">This score is an estimate. Anthropic doesn’t publish how it converts correct answers to the 100 to 1,000 scale. Aim for 85% or more here to leave a margin.{a.learn && " Take one in exam mode for a truer estimate: this one was untimed."}</p>
      <div className="actions">{weak && weak.right < weak.total && <Link className="btn primary" href={`/${slug(code)}/practice?domain=${weak.id}`}>Practise your weakest domain</Link>}<Link className="btn" href={`/${slug(code)}/mock`}>New mock exam</Link><Link className="btn" href={`/${slug(code)}`}>Back to {code}</Link></div>
      <section><h2>By domain</h2>{weak && weak.right < weak.total && <p>Weakest: {weakName}.</p>}
        <ul className="rows">{a.domains.map((d) => { const pct = d.total ? Math.round((100 * d.right) / d.total) : 0; return <li key={d.id}><div className="rowhead"><span>{e.domains[d.id - 1].name}</span><span>{pct}%</span></div><div className="meter" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div><p className="muted">{d.right} of {d.total} correct</p></li>; })}</ul>
      </section>
      <section><h2>Review answers</h2>
        <div className="seg" role="group" aria-label="Show">{(["wrong", "flagged", "all"] as const).map((k) => <button key={k} aria-pressed={show === k} onClick={() => setShow(k)}>{{ wrong: "Missed", flagged: "Flagged", all: "All" }[k]} ({count[k]})</button>)}</div>
        {list.length === 0 && <p className="muted">{show === "wrong" ? "You didn’t miss any." : "You didn’t flag any questions."}</p>}
        {list.map(({ it, i, q, ok }) => (
          <details key={i} className="review"><summary><span className={ok ? "tag good" : "tag bad"}>{ok ? "Correct" : a.answers[i] ? "Missed" : "No answer"}</span>{!it.s && <span className="tag">Unscored</span>}<span className="rtext">{i + 1}. <Text>{q.stem}</Text></span></summary>
            <p className="muted">{e.domains[q.domain - 1].name}: {e.domains[q.domain - 1].objectives.find((o) => o.id === q.objective)?.title}</p>
            <QuestionView q={q} order={it.o} selected={a.answers[i] ?? []} reveal name={`r${i}`} /></details>))}
      </section>
    </>
  );
}
