// Checks that every cited source page exists.
import { readFileSync, readdirSync } from "node:fs";
const at = {}; for (const ex of readdirSync("question-bank").filter((x) => !x.startsWith("."))) for (const f of readdirSync(`question-bank/${ex}`).filter((f) => f.endsWith(".json"))) for (const q of JSON.parse(readFileSync(`question-bank/${ex}/${f}`))) if (q.source.startsWith("http")) (at[q.source.split("#")[0]] ??= []).push(`${ex}/${f}`);
const urls = Object.keys(at); let bad = 0;
await Promise.all(Array.from({ length: 8 }, async () => { while (urls.length) { const u = urls.pop(); let s; try { s = (await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(15000) })).status; } catch (e) { s = e.name; } if (s !== 200) { bad++; console.log(s, u, at[u].length, [...new Set(at[u])].slice(0, 3).join(" ")); } } }));
console.log(Object.keys(at).length, "pages cited,", bad, "not reachable");
