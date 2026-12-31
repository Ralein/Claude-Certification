"use client";
import Link from "next/link";
import { EXAMS, slug } from "@/lib/exams";
import { useBank } from "@/lib/bank";
import { useStore } from "@/lib/store";
import { LoadError } from "./Status";

export default function Hub({ code }: { code: string }) {
  const e = EXAMS[code], base = `/${slug(code)}`, s = useStore(), { bank, error, retry } = useBank(code);
  const tries = s.attempts.filter((a) => a.exam === code);
  const done = bank?.list.filter((q) => s.stats[q.id]).length ?? 0;
  const wrong = bank?.list.filter((q) => s.stats[q.id]?.last === 0).length ?? 0;
  return (
    <>
      <p className="code">{code}</p><h1>{e.title}</h1>
      <p className="lead">{e.items} questions in {e.minutes} minutes. Pass mark {e.passing} on a 100 to 1,000 scale.</p>
      <div className="actions">
        <Link className="btn primary" href={`${base}/mock`}>{s.active[code] ? "Resume mock exam" : "Start mock exam"}</Link>
        <Link className="btn" href={`${base}/practice`}>Practise by topic</Link>
        {wrong > 0 && <Link className="btn" href={`${base}/practice?show=wrong`}>Redo {wrong} missed</Link>}
        <Link className="btn" href={`${base}/notes`}>Study notes</Link>
      </div>
      {error && <LoadError retry={retry} />}
      <section><h2>Your progress by domain</h2>
        <p className="muted">{bank ? `You have answered ${done.toLocaleString("en-US")} of ${bank.list.length.toLocaleString("en-US")} questions.` : "Loading questions…"} “Correct” counts your latest answer to each question.</p>
        <ul className="rows">{e.domains.map((d) => {
          const qs = bank?.list.filter((q) => q.domain === d.id) ?? [], seen = qs.filter((q) => s.stats[q.id]), ok = seen.filter((q) => s.stats[q.id].last === 1).length;
          const pct = seen.length ? Math.round((100 * ok) / seen.length) : 0;
          return <li key={d.id}><div className="rowhead"><Link href={`${base}/practice?domain=${d.id}`}>{d.name}</Link><span className="muted">{d.weight}% of exam</span></div>
            <div className="meter" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
            <p className="muted">{seen.length ? `${pct}% correct, ${seen.length} of ${qs.length} answered` : "Not started"}</p></li>;
        })}</ul>
      </section>
      <section><h2>Mock exams</h2>
        {tries.length === 0 ? <p className="muted">Your results will appear here after your first mock exam.</p> :
          <ul className="rows">{tries.map((a) => <li key={a.id}><div className="rowhead"><Link href={`${base}/results?id=${a.id}`}>{new Date(a.at).toLocaleString()}</Link><span className={a.learn ? "tag" : a.pass ? "tag good" : "tag bad"}>{a.learn ? "Learn mode" : `${a.pass ? "Pass" : "Not yet"}, about ${a.score}`}</span></div><p className="muted">{a.right} of {a.total} scored questions correct{a.learn ? "" : `, ${Math.round(a.seconds / 60)} min`}</p></li>)}</ul>}
      </section>
      <p className="muted">Format from Anthropic’s exam guide {e.guide}.</p>
    </>
  );
}
