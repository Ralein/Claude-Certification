import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { assemble } from "../lib/engine.ts";
import { CODES, EXAMS } from "../lib/exams.ts";
import type { Question } from "../lib/types.ts";

for (const code of CODES) test(`${code}: the real bank has 1,000+ valid questions and fills every exam`, () => {
  const bank: Question[] = JSON.parse(readFileSync(new URL(`../public/data/${code}.json`, import.meta.url), "utf8")), e = EXAMS[code];
  assert.ok(bank.length >= 1000, `${bank.length} questions`);
  assert.equal(new Set(bank.map((q) => q.id)).size, bank.length);
  for (const q of bank) { const n = q.options.filter((o) => o.ok).length; assert.ok((n === 1 && q.options.length === 4) || (n === 2 && q.options.length === 5), q.id); }
  for (const d of e.domains) {
    const share = (100 * bank.filter((q) => q.domain === d.id).length) / bank.length;
    assert.ok(Math.abs(share - d.weight) < 2, `${d.name} is ${share.toFixed(1)}%, should be near ${d.weight}%`);
    for (const o of d.objectives) assert.ok(bank.some((q) => q.objective === o.id), o.id);
  }
  for (let i = 0; i < 300; i++) assert.equal(assemble(bank, e).length, e.items);
});
