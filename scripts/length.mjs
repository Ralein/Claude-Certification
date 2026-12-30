// Where the correct option falls when options are sorted by length (1 = shortest, 4 = longest). An even bank is near 25% each.
import { readFileSync, readdirSync } from "node:fs";
for (const ex of readdirSync("question-bank").filter((x) => !x.startsWith("."))) { const c = [0, 0, 0, 0]; let n = 0;
  for (const f of readdirSync(`question-bank/${ex}`).filter((f) => f.endsWith(".json"))) for (const q of JSON.parse(readFileSync(`question-bank/${ex}/${f}`))) { if (q.options.length !== 4) continue; const k = q.options.find((o) => o.ok).t.length; c[q.options.filter((o) => !o.ok && o.t.length < k).length]++; n++; }
  console.log(ex, n, c.map((x) => Math.round((100 * x) / n) + "%").join(" ")); }
