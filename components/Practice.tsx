"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { EXAMS, slug } from "@/lib/exams";
import { type Bank, useBank } from "@/lib/bank";
import { correctSet, isRight, shuffle } from "@/lib/engine";
import { getStore, recordAnswers, toggleMark, useReady, useStore } from "@/lib/store";
import type { Question } from "@/lib/types";
import QuestionView from "./QuestionView";
import { LoadError, Loading } from "./Status";

export default function Practice({ code }: { code: string }) {
  const ready = useReady(), { bank, error, retry } = useBank(code);
  if (error) return <LoadError retry={retry} />;
  return ready && bank ? <Inner code={code} bank={bank} /> : <Loading />;
}

const SHOW = { new: "Not answered yet", wrong: "Missed last time", marked: "Bookmarked", any: "Everything" };
type Show = keyof typeof SHOW;

function Inner({ code, bank }: { code: string; bank: Bank }) {
  const e = EXAMS[code], params = useSearchParams(), store = useStore();
  const p = params.get("show"), [show, setShow] = useState<Show>(p === "wrong" || p === "marked" || p === "any" ? p : "new");
  const [topic, setTopic] = useState(params.get("domain") ?? params.get("objective") ?? ""), [scenario, setScenario] = useState("");
  const [queue, setQueue] = useState<{ q: Question; o: number[] }[] | null>(null), [at, setAt] = useState(0), [sel, setSel] = useState<number[]>([]), [shown, setShown] = useState(false), [right, setRight] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (queue) { window.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); } }, [at, queue]);

  const pool = useMemo(() => bank.list.filter((q) => (!topic || q.objective === topic || String(q.domain) === topic) && (!scenario || String(q.scenario) === scenario)
    && (show === "any" || (show === "new" ? !store.stats[q.id] : show === "wrong" ? store.stats[q.id]?.last === 0 : store.marks[q.id]))), [bank, topic, scenario, show, store]);

  const keys = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => { const f = (x: KeyboardEvent) => keys.current(x); window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, []);
  useEffect(() => { if (!queue || at >= queue.length) keys.current = () => {}; }, [at, queue]);

  const start = () => {
    const seen = getStore().seen;
    setQueue(shuffle(pool).sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0)).map((q) => ({ q, o: shuffle(q.options.map((_, i) => i)) })));
    setAt(0); setSel([]); setShown(false); setRight(0);
  };

  if (!queue) return (
    <div className="narrow">
      <p className="code">{code}</p><h1>Practise by topic</h1><p className="lead">No timer. Each answer is explained as soon as you check it. On a laptop, keys 1 to 5 choose and Enter checks.</p>
      <div className="form">
        <label>Topic<select value={topic} onChange={(x) => setTopic(x.target.value)}><option value="">All topics</option>{e.domains.map((d) => <optgroup key={d.id} label={d.name}><option value={d.id}>All of {d.name}</option>{d.objectives.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}</optgroup>)}</select></label>
        {e.scenarios && <label>Scenario<select value={scenario} onChange={(x) => setScenario(x.target.value)}><option value="">All scenarios</option>{e.scenarios.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>}
        <label>Questions<select value={show} onChange={(x) => setShow(x.target.value as Show)}>{Object.entries(SHOW).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      </div>
      <p role="status">{pool.length ? `${pool.length.toLocaleString("en-US")} ${pool.length === 1 ? "question matches" : "questions match"}.` : show === "new" ? "You’ve answered all of these. Switch Questions to “Everything” to go again." : "Nothing matches. Try another topic or question type."}</p>
      <div className="actions"><button className="btn primary" disabled={!pool.length} onClick={start}>Start practising</button><Link className="btn" href={`/${slug(code)}`}>Back to {code}</Link></div>
    </div>);

  if (at >= queue.length) return <div className="narrow"><h1 ref={head} tabIndex={-1}>Set finished</h1><p className="lead">{right} of {queue.length} correct.</p><div className="actions"><button className="btn primary" onClick={() => setQueue(null)}>Choose another set</button><Link className="btn" href={`/${slug(code)}`}>Back to {code}</Link></div></div>;

  const { q, o } = queue[at], need = correctSet(q).length, sc = e.scenarios?.find((s) => s.id === q.scenario), d = e.domains[q.domain - 1];
  const check = () => { const ok = isRight(q, sel); setShown(true); if (ok) setRight(right + 1); recordAnswers([{ id: q.id, ok }]); };
  const next = () => { setAt(at + 1); setSel([]); setShown(false); };
  keys.current = (x) => {
    if (x.metaKey || x.ctrlKey || x.altKey || x.repeat || /^(BUTTON|A|SUMMARY|PRE)$/.test((x.target as HTMLElement).tagName)) return;
    if (x.key === "Enter") { if (shown) next(); else if (sel.length === need) check(); }
    else if (/^[1-5]$/.test(x.key) && !shown) { const i = o[Number(x.key) - 1]; if (i === undefined) return; if (need === 1) setSel([i]); else if (sel.includes(i)) setSel(sel.filter((v) => v !== i)); else if (sel.length < need) setSel([...sel, i]); }
  };
  return (
    <div className="narrow wide">
      <div className="exambar"><strong>{at + 1} of {queue.length.toLocaleString("en-US")}</strong><span className="muted">{right} correct</span><button className="btn small" onClick={() => setQueue(null)}>End practice</button></div>
      <h1 className="qnum" ref={head} tabIndex={-1}>{d.objectives.find((x) => x.id === q.objective)?.title}</h1><p className="muted">{d.name}, {q.difficulty}</p>
      {sc && <details className="scenario" key={at}><summary>Scenario: {sc.name}</summary><p>{sc.text}</p></details>}
      <QuestionView q={q} order={o} selected={sel} onChange={setSel} reveal={shown} name={`p${at}`} />
      <p className={shown ? `verdict ${isRight(q, sel) ? "good" : "bad"}` : "sr"} role="status">{shown ? (isRight(q, sel) ? "Correct" : "Not correct") : ""}</p>
      <div className="pager"><button className="btn" aria-pressed={!!store.marks[q.id]} onClick={() => toggleMark(q.id)}>{store.marks[q.id] ? "Bookmarked" : "Bookmark"}</button>
        {shown ? <button className="btn primary" onClick={next}>{at + 1 < queue.length ? "Next question" : "Finish"}</button> : <><button className="btn" onClick={next}>Skip</button><button className="btn primary" disabled={sel.length !== need} onClick={check}>Check answer</button></>}</div>
    </div>
  );
}
