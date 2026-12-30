// Finds option text that seems to belong to another question in the same file (bad edits). Prints the weakest matches.
import { readFileSync, readdirSync } from "node:fs";
const stop = new Set("the a an and or of to in on for with that this it is are be so each every one than then from by as at its can cannot not no has have use uses using into when which what before after more only all any will would claude model".split(" "));
const st = (w) => w.replace(/(ing|ed|es|s|ly|ion|ions)$/, ""), W = (s) => new Set((s.toLowerCase().match(/[a-z0-9_]{3,}/g) ?? []).filter((w) => !stop.has(w)).map(st).filter((w) => w.length > 2));
const rows = [], cut = Number(process.argv[2] ?? 0.12);
for (const ex of readdirSync("question-bank").filter((x) => !x.startsWith("."))) for (const f of readdirSync(`question-bank/${ex}`).filter((f) => f.endsWith(".json"))) {
  let Q; try { Q = JSON.parse(readFileSync(`question-bank/${ex}/${f}`)); } catch { continue; }
  const ctx = (q, skip) => W(q.stem + " " + (q.exhibit ? q.exhibit.title + " " + q.exhibit.code : "") + " " + q.takeaway + " " + q.options.map((o, k) => (k === skip ? "" : o.t + " ") + (o.why ?? "")).join(" "));
  const full = Q.map((q) => ctx(q, -1)); const df = {}; full.forEach((s) => s.forEach((w) => (df[w] = (df[w] ?? 0) + 1)));
  const wt = (w) => 1 / (df[w] ?? 0.5), score = (t, c) => { let a = 0, b = 0; t.forEach((w) => { b += wt(w); if (c.has(w)) a += wt(w); }); return b ? a / b : 1; };
  Q.forEach((q, i) => q.options.forEach((o, k) => {
    const t = W(o.t), own = score(t, ctx(q, k)); let best = 0, at = -1; Q.forEach((_, j) => { if (j !== i) { const s = score(t, full[j]); if (s > best) { best = s; at = j; } } });
    if (best - own > cut) rows.push([best - own, `${ex}/${f}#${i + 1}${o.ok ? " KEY" : ""} own=${own.toFixed(2)} vs #${at + 1}=${best.toFixed(2)} | ${o.t} || ${o.why}`]);
  }));
}
rows.sort((a, b) => b[0] - a[0]).forEach((r) => console.log(r[1].slice(0, 330))); console.log(rows.length, "flagged");
