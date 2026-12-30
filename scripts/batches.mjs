// Groups unfinished manifest files into writer batches of roughly 110 questions, whole objectives together, exams interleaved.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
const man = JSON.parse(readFileSync("docs-dev/manifest.json")).filter((m) => !existsSync(m.file));
const per = {};
for (const ex of [...new Set(man.map((m) => m.exam))]) {
  const objs = Object.values(Object.groupBy(man.filter((m) => m.exam === ex), (m) => m.objective)); const L = []; let cur = [], n = 0;
  for (const o of objs) { const c = o.reduce((s, m) => s + m.count, 0); if (n && n + c > 125) { L.push(cur); cur = []; n = 0; } cur.push(...o); n += c; }
  if (cur.length) L.push(cur); per[ex] = L;
}
const out = []; for (let i = 0; Object.values(per).some((l) => l[i]); i++) for (const l of Object.values(per)) if (l[i]) out.push(l[i]);
writeFileSync("docs-dev/batches.json", JSON.stringify(out.map((b) => ({ exam: b[0].exam, total: b.reduce((s, m) => s + m.count, 0), files: b.map((m) => m.file) }))));
out.forEach((b, i) => console.log(i + 1, b[0].exam, b.reduce((s, m) => s + m.count, 0), [...new Set(b.map((m) => m.objective))].join(" "), "files", b.length));
