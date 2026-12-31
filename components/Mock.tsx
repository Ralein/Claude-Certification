"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EXAMS, slug } from "@/lib/exams";
import { type Bank, useBank } from "@/lib/bank";
import { assemble, correctSet, grade, isRight } from "@/lib/engine";
import { addAttempt, getStore, recordAnswers, setActive, useReady, useStore } from "@/lib/store";
import type { Exam, Session } from "@/lib/types";
import QuestionView from "./QuestionView";
import { LoadError, Loading } from "./Status";

export default function Mock({ code }: { code: string }) {
  const exam = EXAMS[code], router = useRouter(), ready = useReady(), { bank, error, retry } = useBank(code);
  const sess = useStore().active[code], [scoring, setScoring] = useState(false);

  const finish = useCallback(() => {
    const s = getStore().active[code];
    if (!s || !bank) return;
    setScoring(true);
    const a = grade(s, exam, bank.byId, Date.now());
    addAttempt(s.learn ? { ...a, learn: true } : a);
    recordAnswers(s.items.flatMap((it, i) => { const q = bank.byId.get(it.q), skip = s.learn && (s.checked?.includes(i) || !s.answers[i]); return q && !skip ? [{ id: q.id, ok: isRight(q, s.answers[i]) }] : []; }));
    setActive(code, null);
    router.replace(`/${slug(code)}/results?id=${a.id}`);
  }, [bank, code, exam, router]);

  if (error) return <LoadError retry={retry} />;
  if (!bank || !ready) return <Loading />;
  if (scoring) return <p role="status">Scoring your exam…</p>;
  if (!sess) return <Intro code={code} exam={exam} bank={bank} />;
  if (sess.items.some((it) => !bank.byId.has(it.q))) return (
    <div className="card"><h1>This mock can’t be resumed</h1><p>The question bank was updated and some of its questions are gone. Your other progress is safe.</p><button className="btn primary" onClick={() => setActive(code, null)}>Start a new one</button></div>);
  return <Runner key={sess.id} code={code} exam={exam} bank={bank} sess={sess} finish={finish} />;
}

function Intro({ code, exam, bank }: { code: string; exam: Exam; bank: Bank }) {
  const start = (learn: boolean) => {
    const now = Date.now();
    setActive(code, { id: now.toString(36), exam: code, startedAt: now, endsAt: learn ? Number.MAX_SAFE_INTEGER : now + exam.minutes * 60_000, items: assemble(bank.list, exam, getStore().seen), answers: {}, flags: [], cur: 0, ...(learn && { learn, checked: [] }) });
    window.scrollTo(0, 0);
  };
  return (
    <div className="narrow">
      <p className="code">{code}</p><h1>Mock exam</h1>
      <ul className="facts">
        <li><strong>{exam.items} questions</strong>, split across domains by their official weights.</li>
        {exam.items > exam.scored && <li><strong>{exam.items - exam.scored} questions don’t count</strong> toward your score, as on the real exam. You won’t know which until the end.</li>}
        {exam.scenarioDraw && <li><strong>{exam.scenarioDraw} of {exam.scenarios!.length} scenarios</strong> are picked at random, with {exam.scored / exam.scenarioDraw} questions each.</li>}
        <li><strong>Two-answer questions</strong> need both right.</li>
      </ul>
      <div className="grid two">
        <section className="card mode"><h2>Learn mode</h2><p>Check each answer as you go and see why every option is right or wrong. No time limit, and you can leave and resume.</p><button className="btn primary" onClick={() => start(true)}>Start in learn mode</button></section>
        <section className="card mode"><h2>Exam mode</h2><p>Like the real exam. Answers stay hidden until you submit, and the clock keeps running if you close the page.</p><button className="btn primary" onClick={() => start(false)}>Start the {exam.minutes}-minute exam</button></section>
      </div>
      <div className="actions"><Link className="btn" href={`/${slug(code)}`}>Not now</Link></div>
      <p className="muted">On a laptop: keys 1 to 5 choose an answer, Enter checks it in learn mode, the arrow keys move between questions, and F flags one for review.</p>
    </div>
  );
}

const clock = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)), p = (n: number) => String(n).padStart(2, "0"); return `${Math.floor(s / 3600)}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`; };

function Timer({ endsAt, onEnd }: { endsAt: number; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now()), left = endsAt - now;
  useEffect(() => {
    const tick = () => { const n = Date.now(); setNow(n); if (n >= endsAt) onEnd(); };
    tick(); const id = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, [endsAt, onEnd]);
  const warn = left <= 60_000 ? "1 minute left" : left <= 600_000 ? "10 minutes left" : "";
  return <><span className={`timer ${warn ? "low" : ""}`} role="timer" aria-label="Time left">{clock(left)}</span><span className="sr" aria-live="assertive">{warn}</span></>;
}

function Runner({ code, exam, bank, sess, finish }: { code: string; exam: Exam; bank: Bank; sess: Session; finish: () => void }) {
  const [overview, setOverview] = useState(false), head = useRef<HTMLHeadingElement>(null), moved = useRef(false);
  const cur = sess.cur, item = sess.items[cur], q = bank.byId.get(item.q)!, n = sess.items.length, sel = sess.answers[cur] ?? [];
  const learn = !!sess.learn, checked = sess.checked ?? [], shown = learn && checked.includes(cur);
  const save = useCallback((p: Partial<Session>) => { const s = getStore().active[code]; if (s) setActive(code, { ...s, ...p }); }, [code]);
  const go = useCallback((i: number) => { if (i < 0 || i >= n) return; moved.current = true; setOverview(false); save({ cur: i }); }, [n, save]);
  const answer = useCallback((v: number[]) => { const s = getStore().active[code]; if (!s || s.checked?.includes(s.cur)) return; const answers = { ...s.answers }; if (v.length) answers[s.cur] = v; else delete answers[s.cur]; save({ answers }); }, [code, save]);
  const flag = useCallback(() => { const s = getStore().active[code]; if (s) save({ flags: s.flags.includes(s.cur) ? s.flags.filter((x) => x !== s.cur) : [...s.flags, s.cur] }); }, [code, save]);

  const ready = learn && !shown && sel.length === correctSet(q).length;
  const check = useCallback(() => { const s = getStore().active[code]; if (!s || s.checked?.includes(s.cur)) return; save({ checked: [...(s.checked ?? []), s.cur] }); recordAnswers([{ id: q.id, ok: isRight(q, s.answers[s.cur]) }]); }, [code, q, save]);
  const next = useCallback(() => { if (cur < n - 1) go(cur + 1); else { moved.current = true; setOverview(true); } }, [cur, go, n]);

  useEffect(() => { if (moved.current) { window.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); } }, [cur, overview]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (overview || e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).tagName === "PRE") return;
      const radio = (e.target as HTMLInputElement).type === "radio";
      if (e.key === "ArrowRight" && !radio) go(cur + 1);
      else if (e.key === "ArrowLeft" && !radio) go(cur - 1);
      else if (e.key.toLowerCase() === "f") flag();
      else if (e.key === "Enter" && learn && !e.repeat && !/^(BUTTON|A|SUMMARY)$/.test((e.target as HTMLElement).tagName)) { if (ready) check(); else if (shown) next(); }
      else if (/^[1-5]$/.test(e.key)) {
        const i = item.o[Number(e.key) - 1]; if (i === undefined) return;
        const need = correctSet(q).length;
        if (need === 1) answer([i]); else if (sel.includes(i)) answer(sel.filter((x) => x !== i)); else if (sel.length < need) answer([...sel, i]);
      }
    };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  }, [answer, check, cur, flag, go, item, learn, next, overview, q, ready, sel, shown]);

  const complete = (i: number) => (sess.answers[i]?.length ?? 0) === correctSet(bank.byId.get(sess.items[i].q)!).length;
  const open = sess.items.map((_, i) => i).filter((i) => !complete(i)), flagged = sess.flags.includes(cur);
  const sc = exam.scenarios?.find((s) => s.id === q.scenario);
  const scIndex = sc ? [...new Set(sess.items.map((it) => bank.byId.get(it.q)!.scenario))].indexOf(sc.id) + 1 : 0;
  const map = <ol className="qmap">{sess.items.map((_, i) => <li key={i}><button className={`${complete(i) ? "done" : ""} ${i === cur ? "here" : ""} ${sess.flags.includes(i) ? "flag" : ""}`} aria-current={i === cur ? "true" : undefined} aria-label={`Question ${i + 1}, ${complete(i) ? "answered" : "not answered"}${sess.flags.includes(i) ? ", flagged" : ""}`} onClick={() => go(i)}>{i + 1}</button></li>)}</ol>;
  const submit = () => { if (window.confirm(open.length ? `${open.length} ${open.length === 1 ? "question isn’t" : "questions aren’t"} fully answered and will be marked wrong. Submit now?` : "Submit your exam? You can’t change answers after this.")) finish(); };

  return (
    <div className="runner">
      <div className="exambar"><strong>{code}</strong>{learn ? <span className="muted">{checked.filter((i) => isRight(bank.byId.get(sess.items[i].q)!, sess.answers[i])).length} of {checked.length} correct</span> : <Timer endsAt={sess.endsAt} onEnd={finish} />}<button className="btn small" aria-expanded={overview} onClick={() => { moved.current = true; setOverview(!overview); }}>{overview ? "Back to question" : "Review all"}</button></div>
      {overview ? (
        <section className="narrow"><h1 ref={head} tabIndex={-1}>Review your answers</h1>
          <p>{open.length ? `${open.length} not fully answered.` : "Every question is answered."} {sess.flags.length ? `${sess.flags.length} flagged.` : ""}</p>
          {map}<p className="muted">Filled means answered. A corner mark means flagged.</p>
          <div className="actions"><button className="btn primary" onClick={submit}>Submit exam</button>{open.length > 0 && <button className="btn" onClick={() => go(open[0])}>Go to first unanswered</button>}</div>
        </section>
      ) : (
        <div className="split">
          <section>
            <h1 className="qnum" ref={head} tabIndex={-1}>Question {cur + 1} of {n}</h1>
            {sc && <details className="scenario" key={sc.id} open><summary>Scenario {scIndex} of {exam.scenarioDraw}: {sc.name}</summary><p>{sc.text}</p></details>}
            <QuestionView q={q} order={item.o} selected={sel} onChange={answer} reveal={shown} name={`q${cur}`} />
            {learn && <p className={shown ? `verdict ${isRight(q, sel) ? "good" : "bad"}` : "sr"} role="status">{shown ? (isRight(q, sel) ? "Correct" : "Not correct") : ""}</p>}
            <div className="pager">
              <button className="btn" disabled={cur === 0} onClick={() => go(cur - 1)}>Previous</button>
              <button className="btn" aria-pressed={flagged} onClick={flag}>{flagged ? "Flagged" : "Flag"}</button>
              {ready ? <button key="check" className="btn primary" onClick={check}>Check answer</button> : <button key="next" className={learn && !shown ? "btn" : "btn primary"} onClick={next}>{cur === n - 1 ? "Review and submit" : learn && !shown ? "Skip" : "Next"}</button>}
            </div>
          </section>
          <aside aria-label="All questions">{map}</aside>
        </div>
      )}
    </div>
  );
}
