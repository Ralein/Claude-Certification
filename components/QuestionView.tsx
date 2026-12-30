"use client";
import type { Question } from "@/lib/types";
import { correctSet } from "@/lib/engine";
import Text from "./Text";

type Props = { q: Question; order: number[]; selected: number[]; onChange?: (sel: number[]) => void; reveal: boolean; name: string };

export default function QuestionView({ q, order, selected, onChange, reveal, name }: Props) {
  const need = correctSet(q).length, multi = need > 1;
  const toggle = (i: number) => {
    if (!onChange) return;
    if (!multi) return onChange([i]);
    if (selected.includes(i)) onChange(selected.filter((x) => x !== i));
    else if (selected.length < need) onChange([...selected, i]);
  };
  return (
    <div className="question">
      <p className="stem"><Text>{q.stem}</Text></p>
      {q.exhibit && <figure className="exhibit"><figcaption>{q.exhibit.title}</figcaption><pre tabIndex={0}><code>{q.exhibit.code}</code></pre></figure>}
      <fieldset className="options">
        <legend>{multi ? `Select ${need} answers` : "Select 1 answer"}</legend>
        {order.map((i, pos) => {
          const o = q.options[i], on = selected.includes(i);
          const state = reveal ? (o.ok ? "good" : on ? "bad" : "plain") : on ? "on" : "";
          return (
            <div key={i} className={`option ${state}`}>
              <label>
                <input type={multi ? "checkbox" : "radio"} name={name} checked={on} disabled={reveal || (multi && !on && selected.length >= need)} onChange={() => toggle(i)} />
                <span className="letter" aria-hidden="true">{String.fromCharCode(65 + pos)}</span>
                <span className="otext"><Text>{o.t}</Text></span>
              </label>
              {reveal && <p className="why"><strong>{o.ok ? (on ? "Correct, you chose this. " : "Correct answer. ") : on ? "You chose this. Not correct. " : "Not correct. "}</strong><Text>{o.why}</Text></p>}
            </div>
          );
        })}
      </fieldset>
      {reveal && <div className="takeaway"><p><strong>Remember:</strong> <Text>{q.takeaway}</Text></p>
        <p className="muted">Source: {q.source.startsWith("https://") ? <a href={q.source} target="_blank" rel="noreferrer">{q.source.replace(/^https:\/\//, "")}</a> : "Official exam guide"}</p></div>}
    </div>
  );
}
