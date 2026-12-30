// Merges question-bank/<EXAM>/*.json into one file per exam that the app loads on demand.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../", import.meta.url);
const bp = JSON.parse(readFileSync(new URL("data/blueprint.json", root)));
mkdirSync(new URL("public/data/", root), { recursive: true });
const counts = {};
// "Stem" is exam-writer jargon; learners see "the question".
const plain = (t) => t.replace(/\b(the|this) stem\b/gi, (_, a) => `${a} question`);
for (const exam of Object.keys(bp)) {
  const dir = new URL(`question-bank/${exam}/`, root), ids = new Set(), out = [];
  for (const f of readdirSync(dir).filter((f) => /^d\do\d+[a-f]\.json$/.test(f)).sort()) {
    for (const { angle, ...q } of JSON.parse(readFileSync(new URL(f, dir)))) {
      const id = createHash("sha1").update(`${exam}|${q.objective}|${angle}`).digest("hex").slice(0, 10);
      if (ids.has(id)) throw new Error(`Duplicate question angle in ${exam}/${f}: ${angle}`);
      ids.add(id);
      out.push({ id, domain: Number(q.objective.split(".")[0]), ...q, takeaway: plain(q.takeaway), options: q.options.map((o) => ({ ...o, why: plain(o.why) })) });
    }
  }
  counts[exam] = Object.fromEntries([["total", out.length], ...bp[exam].domains.map((d) => [d.id, out.filter((q) => q.domain === d.id).length])]);
  writeFileSync(new URL(`public/data/${exam}.json`, root), JSON.stringify(out));
}
writeFileSync(new URL("data/counts.json", root), JSON.stringify(counts));
console.log("Question bank:", Object.entries(counts).map(([k, v]) => `${k} ${v.total}`).join(", "));
