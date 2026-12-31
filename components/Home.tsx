"use client";
import Link from "next/link";
import { CODES, EXAMS, slug } from "@/lib/exams";
import { useStore } from "@/lib/store";
import counts from "@/data/counts.json";

export default function Home() {
  const s = useStore();
  return (
    <>
      <h1>Practise for the Claude certification exams</h1>
      <p className="lead">Take a timed mock exam, or practise one topic at a time with every answer explained.</p>
      <div className="grid two">
        {CODES.map((c) => {
          const e = EXAMS[c], tries = s.attempts.filter((a) => a.exam === c && !a.learn), best = Math.max(0, ...tries.map((a) => a.score));
          return (
            <Link key={c} href={`/${slug(c)}`} className="card examcard">
              <span className="code">{c}</span><h2>{e.short}</h2>
              <p className="muted">{e.items} questions, {e.minutes} minutes. {(counts as Record<string, Record<string, number>>)[c].total.toLocaleString("en-US")} in the bank.</p>
              <p>{s.active[c] ? "Mock exam in progress" : tries.length ? `Best estimate ${best} of 1000 from ${tries.length} ${tries.length === 1 ? "mock" : "mocks"}` : "No mock exams yet"}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
