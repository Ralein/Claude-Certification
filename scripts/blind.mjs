// Blind-answer check. export <n>: print set n (about 150 questions, no key). grade: compare answers in docs-dev/blind/*.txt with the key.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const man = JSON.parse(readFileSync("docs-dev/manifest.json")), [cmd, n] = process.argv.slice(2), dir = process.argv.includes("--guess") ? "docs-dev/blind/guess" : "docs-dev/blind"; mkdirSync(dir, { recursive: true });
const h = (s) => createHash("sha1").update(s).digest("hex");
const code = (q) => h(q.stem + JSON.stringify(q.exhibit ?? "") + q.options.map((o) => o.t).sort().join("|")).slice(0, 8);
const order = (q) => q.options.map((o, i) => [h(code(q) + o.t), i]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((x) => x[1]);
const all = man.filter((m) => existsSync(m.file)).flatMap((m) => { try { return JSON.parse(readFileSync(m.file)).map((q, i) => ({ q, at: `${m.file}#${i + 1}`, exam: m.exam })); } catch { return []; } });
const files = () => readdirSync(dir).filter((f) => f.endsWith(".txt"));
const answers = () => { const A = {}; for (const f of files()) for (const l of readFileSync(`${dir}/${f}`, "utf8").split("\n")) { const m = l.replace(/^(\S+\s+[A-E])\s*,\s*([A-E])\b/, '$1$2').match(/^([0-9a-f]{8})\s+([A-E]{1,2})\b\s*(.*)$/); if (m) A[m[1]] = { a: m[2], note: m[3] }; } return A; };
if (cmd === "plan") {
  const A = answers(), plan = existsSync(`${dir}/plan.json`) ? JSON.parse(readFileSync(`${dir}/plan.json`)) : [], used = new Set(plan.flat());
  const settled = (x) => (process.env.BUSY ? !new RegExp(process.env.BUSY).test(x.at) : Date.now() - statSync(x.at.split("#")[0]).mtimeMs > 6 * 60_000); // skip files still being edited
  const todo = all.filter((x) => !A[code(x.q)] && !used.has(code(x.q)) && settled(x)).sort((a, b) => (code(a.q) < code(b.q) ? -1 : 1)); const size = Number(n) || 150;
  for (let i = 0; i < todo.length && (process.argv.includes("--rest") || todo.length - i >= size); i += size) plan.push(todo.slice(i, i + size).map((x) => code(x.q)));
  writeFileSync(`${dir}/plan.json`, JSON.stringify(plan)); plan.forEach((p, i) => console.log(`set ${i + 1}: ${p.length}${p.every((c) => A[c]) ? " done" : ""}`));
}
if (cmd === "export") {
  const [a = 1, b = 999] = process.argv.slice(4).map(Number), by = new Map(all.map((x) => [code(x.q), x]));
  JSON.parse(readFileSync(`${dir}/plan.json`))[n - 1].slice(a - 1, b).forEach((c) => { const x = by.get(c); if (!x) return; const { q } = x; const hide = process.argv.includes("--options-only"); console.log(hide ? `\n${c}` : `\n${c} (${x.exam}) ${q.stem}`); if (q.exhibit && !hide) console.log(`<<${q.exhibit.title}>>\n${q.exhibit.code}`); order(q).forEach((i, k) => console.log(`${"ABCDE"[k]}. ${q.options[i].t}`)); });
}
if (cmd === "grade") {
  const A = answers(); let done = 0, same = 0; const bad = [];
  for (const x of all) { const r = A[code(x.q)]; if (!r) continue; done++; const o = order(x.q), key = o.map((i, k) => (x.q.options[i].ok ? "ABCDE"[k] : "")).join(""); const got = [...r.a].sort().join(""); if (got === key && !/\?/.test(r.note)) same++; else bad.push(`${got === key ? "DOUBT" : "DIFF "} ${x.at} key=${key} got=${got} ${r.note}`); }
  console.log(`${done} of ${all.length} answered, ${same} clean, ${bad.length} to review`); if (process.argv.includes("-l")) console.log(bad.join("\n"));
}
