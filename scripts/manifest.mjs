// Work plan: how many questions each objective needs (>=1,080 per exam, split by official weights).
import { readFileSync, writeFileSync } from "node:fs";
const bp = JSON.parse(readFileSync(new URL("../data/blueprint.json", import.meta.url)));
const TARGET = 1090, out = [];
const split = (n, ws) => { const t = ws.reduce((a, b) => a + b, 0), r = ws.map((w) => (n * w) / t), f = r.map(Math.floor); let left = n - f.reduce((a, b) => a + b, 0); r.map((x, i) => [x - f[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left-- > 0) f[i]++; }); return f; };
for (const [exam, e] of Object.entries(bp)) {
  const dn = split(TARGET, e.domains.map((d) => d.weight));
  e.domains.forEach((d, di) => {
    const on = split(dn[di], d.objectives.map(() => 1));
    // Scenario rota weighted 2:1 toward each scenario's primary domains (CCAR-F only).
    const rota = e.scenarios ? e.scenarios.flatMap((s) => Array(s.primary.includes(d.id) ? 2 : 1).fill(s.id)) : null;
    let k = 0;
    d.objectives.forEach((o, oi) => {
      const n = on[oi], a = Math.min(10, n), sizes = [a];
      let rest = n - a; const parts = Math.max(1, Math.ceil(rest / 28)); for (let p = 0; p < parts; p++) { const s = Math.ceil(rest / (parts - p)); if (s) sizes.push(s); rest -= s; }
      sizes.forEach((s, p) => {
        const x = { exam, objective: o.id, title: o.title, part: "abcdef"[p], count: s, file: `question-bank/${exam}/d${o.id.replace(".", "o")}${"abcdef"[p]}.json` };
        if (rota) { x.scenarios = {}; for (let i = 0; i < s; i++) { const sc = rota[k++ % rota.length]; x.scenarios[sc] = (x.scenarios[sc] || 0) + 1; } }
        out.push(x);
      });
    });
  });
}
writeFileSync(new URL("../docs-dev/manifest.json", import.meta.url), JSON.stringify(out, null, 0).replaceAll("},{", "},\n{"));
const sum = (f) => out.filter(f).reduce((s, x) => s + x.count, 0);
for (const ex of Object.keys(bp)) console.log(ex, "total", sum((x) => x.exam === ex), "phase1", sum((x) => x.exam === ex && x.part === "a"), "files", out.filter((x) => x.exam === ex).length);
