// Prints questions for human review. Usage: show.mjs <file> [from] [to] [--key]
import { readFileSync } from "node:fs";
const [f, a = 1, b = 999] = process.argv.slice(2).filter((x) => !x.startsWith("--")), key = process.argv.includes("--key");
JSON.parse(readFileSync(f)).forEach((q, i) => { if (i + 1 < a || i + 1 > b) return;
  console.log(`\n#${i + 1} [${q.objective}${q.scenario ? " S" + q.scenario : ""} ${q.difficulty}] ${q.stem}`); if (q.exhibit) console.log(`<<${q.exhibit.title}>>\n${q.exhibit.code}`);
  q.options.forEach((o, j) => console.log(key ? `${o.ok ? "*" : "-"} ${o.t} || ${o.why}` : `${j}. ${o.t}`)); if (key) console.log("=> " + q.takeaway + " " + q.source); });
