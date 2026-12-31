// Question bank checks. Usage: check.mjs file <path> | angles <EXAM> <obj> | all
import { readFileSync, existsSync } from "node:fs";
const root = new URL("../", import.meta.url), P = (p) => new URL(p, root);
const J = (p) => JSON.parse(readFileSync(P(p), "utf8"));
const man = J("docs-dev/manifest.json"), bp = J("data/blueprint.json");
const words = (s) => s.trim().split(/\s+/).length;
const toks = (s) => new Set(s.toLowerCase().replace(/[^a-z0-9_ ]/g, " ").split(/\s+/).filter((w) => w.length > 3));
const sim = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
export function checkFile(m) {
  const E = [], W = []; let q;
  try { q = J(m.file); } catch (e) { return { E: [`${m.file}: ${e.message}`], W, q: [] }; }
  if (!Array.isArray(q)) return { E: [m.file + ": not an array"], W, q: [] };
  if (q.length < m.count) E.push(`has ${q.length} items, needs ${m.count}`);
  const sc = {}; let longest = 0, shortest = 0, multi = 0, exh = 0;
  q.forEach((x, i) => {
    const at = `#${i + 1}`, bad = (s) => E.push(`${at} ${s}`);
    for (const k of ["objective", "angle", "difficulty", "stem", "options", "takeaway", "source"]) if (!x[k]) bad("missing " + k);
    if (E.length && !Array.isArray(x.options)) return;
    if (x.objective !== m.objective) bad("objective should be " + m.objective);
    if (!["easy", "medium", "hard"].includes(x.difficulty)) bad("difficulty");
    if (!/^(Exam guide|https:\/\/(code\.claude\.com|platform\.claude\.com|modelcontextprotocol\.io|www\.anthropic\.com|genai\.owasp\.org|www\.nist\.gov)\/?)/.test(x.source || "")) bad("source not official");
    if (m.scenarios) { if (!x.scenario) bad("missing scenario"); sc[x.scenario] = (sc[x.scenario] || 0) + 1; } else if (x.scenario) bad("scenario not allowed");
    const ok = x.options.filter((o) => o.ok === true), two = /\(Select TWO\.\)\s*$/.test(x.stem);
    if (x.options.some((o) => !o.t || !o.why || typeof o.ok !== "boolean")) bad("option needs t, ok, why");
    if (two ? !(ok.length === 2 && x.options.length === 5) : !(ok.length === 1 && x.options.length === 4)) bad(`has ${ok.length} correct of ${x.options.length}; select-two=${two}`);
    if (new Set(x.options.map((o) => o.t.trim().toLowerCase())).size !== x.options.length) bad("duplicate options");
    const all = x.stem + x.takeaway + x.options.map((o) => o.t + o.why).join(" ");
    if (/\b[Oo]ptions? [A-E]\b|\b(all|none|both) of the above\b/i.test(all)) bad("refers to option letters/above");
    if (/lorem|TODO|as an ai/i.test(all)) bad("placeholder text");
    if (!/\?\s*(\(Select TWO\.\))?\s*$/.test(x.stem) && !x.stem.slice(-260).includes("?")) bad("stem never asks a question");
    const w = words(x.stem); if (w < 18 || w > 150) bad(`stem is ${w} words`);
    if (x.exhibit) { exh++; if (!x.exhibit.code || !x.exhibit.title) bad("exhibit needs title and code"); else if (x.exhibit.code.split("\n").length > 24) bad("exhibit too long"); }
    if (two) multi++;
    else { const L = x.options.map((o) => o.t.length), c = ok[0] ? ok[0].t.length : 0; const o = Math.max(...x.options.filter((o) => !o.ok).map((o) => o.t.length)); const mn = Math.min(...x.options.filter((o) => !o.ok).map((o) => o.t.length)); if (c > o) longest++; if (c < mn) shortest++; if (c > 1.45 * o) W.push(`${at} correct option much longer than the rest`); }
  });
  const single = q.length - multi;
  if (single >= 8 && longest / single > 0.4) W.push(`correct option is longest in ${longest}/${single} single-answer items (max 35%)`);
  if (single >= 8 && shortest / single > 0.35) W.push(`correct option is SHORTEST in ${shortest}/${single} single-answer items (max 30%): tighten the wrong options or add a needed detail to the right one in some items`);
  if (q.length >= 10 && exh / q.length < 0.12) W.push(`only ${exh} exhibits in ${q.length}`);
  if (m.scenarios) for (const [k, n] of Object.entries(m.scenarios)) if ((sc[k] || 0) < n) W.push(`scenario ${k}: ${sc[k] || 0}/${n}`);
  return { E, W, q, longest, shortest, single, multi, exh };
}
const [cmd, a, b] = process.argv.slice(2);
if (cmd === "file") {
  const m = man.find((m) => a.endsWith(m.file)); if (!m) { console.log("ERROR not in manifest"); process.exit(1); }
  const r = checkFile(m); r.E.forEach((e) => console.log("ERROR", e)); r.W.forEach((e) => console.log("WARN", e));
  console.log(`${m.file}: ${r.q.length} items, ${r.multi} select-two, ${r.exh} exhibits, correct-longest ${r.longest}/${r.single}, correct-shortest ${r.shortest}/${r.single}`); process.exit(r.E.length ? 1 : 0);
}
if (cmd === "angles") man.filter((m) => m.exam === a && m.objective === b && existsSync(P(m.file))).forEach((m) => J(m.file).forEach((q) => console.log("-", q.angle)));
if (cmd === "all") {
  let bad = 0;
  for (const exam of Object.keys(bp)) {
    let n = 0, miss = 0, warn = 0, lg = 0, sg = 0; const T = [];
    for (const m of man.filter((m) => m.exam === exam)) {
      if (!existsSync(P(m.file))) { miss++; continue; }
      const r = checkFile(m); n += r.q.length; warn += r.W.length; lg += r.longest || 0; sg += r.single || 0;
      r.E.forEach((e) => { bad++; console.log("ERROR", m.file, e); }); if (process.argv.includes("-w")) r.W.forEach((e) => console.log("WARN", m.file, e));
      r.q.forEach((q, i) => T.push([m.file + "#" + (i + 1), toks(q.stem + " " + (q.options || []).filter((o) => o.ok).map((o) => o.t).join(" "))]));
    }
    let dup = 0; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const s = sim(T[i][1], T[j][1]); if (s > 0.45) { dup++; console.log("DUP", s.toFixed(2), T[i][0], T[j][0]); } }
    console.log(`${exam}: ${n} questions, ${miss} files missing, ${warn} warnings, ${dup} near-duplicates, correct-longest ${sg ? Math.round((100 * lg) / sg) : 0}%`);
  }
  process.exit(bad ? 1 : 0);
}
