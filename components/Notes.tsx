"use client";
import Link from "next/link";
import { EXAMS, slug } from "@/lib/exams";
import { useBank } from "@/lib/bank";
import Text from "./Text";
import { LoadError, Loading } from "./Status";
export default function Notes({ code }: { code: string }) {
  const e = EXAMS[code], { bank, error, retry } = useBank(code);
  if (error) return <LoadError retry={retry} />;
  if (!bank) return <Loading />;
  return (
    <div className="narrow wide"><p className="code">{code}</p><h1>Study notes</h1><p className="lead">The key point behind every question, grouped by exam objective.</p>
      {e.domains.map((d) => <section key={d.id}><h2>{d.name} <span className="muted">({d.weight}%)</span></h2>
        {d.objectives.map((o) => { const qs = bank.list.filter((q) => q.objective === o.id); return <details key={o.id} className="review"><summary><span className="rtext">{o.title}</span><span className="muted">{qs.length}</span></summary><ul className="notes">{qs.map((q) => <li key={q.id}><Text>{q.takeaway}</Text></li>)}</ul><Link className="btn small" href={`/${slug(code)}/practice?objective=${o.id}`}>Practise this objective</Link></details>; })}</section>)}
    </div>
  );
}
