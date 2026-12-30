import test from "node:test";
import assert from "node:assert/strict";
import { allocate, assemble, estimate, grade, isRight, shuffle } from "../lib/engine.ts";
import { CODES, EXAMS } from "../lib/exams.ts";
import type { Question, Session } from "../lib/types.ts";

// Small seeded generator so failures can be repeated.
const rng = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const fake = (code: string): Question[] => EXAMS[code].domains.flatMap((d) => d.objectives.flatMap((o) => (EXAMS[code].scenarios ?? [{ id: undefined }]).flatMap((s) =>
  Array.from({ length: s.id ? 5 : 24 }, (_, i): Question => ({ id: `${o.id}-${s.id ?? 0}-${i}`, domain: d.id, objective: o.id, scenario: s.id, difficulty: "medium", stem: "s", takeaway: "t", source: "Exam guide", options: [0, 1, 2, 3].map((k) => ({ t: `${k}`, ok: k === 0, why: "w" })) })))));

for (const code of CODES) test(`${code}: every generated exam matches the official format`, () => {
  const e = EXAMS[code], bank = fake(code), by = new Map(bank.map((q) => [q.id, q])), want = allocate(e.scored, e.domains.map((d) => d.weight)), combos = new Set<string>();
  assert.equal(want.reduce((a, b) => a + b, 0), e.scored);
  for (let i = 0; i < 400; i++) {
    const form = assemble(bank, e, {}, rng(i * 7919 + 1));
    assert.equal(form.length, e.items);
    assert.equal(new Set(form.map((x) => x.q)).size, e.items, "no repeats in one exam");
    assert.equal(form.filter((x) => x.s).length, e.scored);
    assert.deepEqual(e.domains.map((d) => form.filter((x) => x.s && by.get(x.q)!.domain === d.id).length), want);
    for (const x of form) assert.deepEqual([...x.o].sort(), [0, 1, 2, 3]);
    if (e.scenarioDraw) {
      const sc = form.map((x) => by.get(x.q)!.scenario!), uniq = [...new Set(sc)];
      assert.equal(uniq.length, 4); combos.add([...uniq].sort().join(""));
      for (const s of uniq) assert.equal(sc.filter((x) => x === s).length, 15);
      assert.equal(sc.filter((x, k) => k > 0 && x !== sc[k - 1]).length, 3, "each scenario is one block");
    }
  }
  if (e.scenarioDraw) assert.equal(combos.size, 15, "all scenario combinations appear");
});

test("questions already seen are avoided while new ones remain", () => {
  const e = EXAMS["CCDV-F"], bank = fake("CCDV-F"), seen: Record<string, number> = {};
  for (const x of assemble(bank, e, seen, rng(1))) seen[x.q] = 1;
  assert.equal(assemble(bank, e, seen, rng(2)).filter((x) => seen[x.q]).length, 0);
});

test("shuffle keeps every item and moves the first option around evenly", () => {
  const r = rng(5), pos = [0, 0, 0, 0];
  for (let i = 0; i < 8000; i++) pos[shuffle([0, 1, 2, 3], r).indexOf(0)]++;
  for (const p of pos) assert.ok(p > 1800 && p < 2200, String(pos));
});

test("scoring: exact match only, blanks wrong, unscored items ignored, late time capped", () => {
  const e = EXAMS["CCDV-F"], bank = fake("CCDV-F"), by = new Map(bank.map((q) => [q.id, q]));
  const q = { ...bank[0], options: [true, true, false, false, false].map((ok, i) => ({ t: `${i}`, ok, why: "" })) };
  assert.equal(isRight(q, [1, 0]), true); assert.equal(isRight(q, [0]), false); assert.equal(isRight(q, [0, 1, 2]), false); assert.equal(isRight(q, undefined), false);
  const items = assemble(bank, e, {}, rng(3)), all = Object.fromEntries(items.map((_, i) => [i, [0]]));
  const s: Session = { id: "x", exam: "CCDV-F", startedAt: 0, endsAt: 7_200_000, items, answers: all, flags: [], cur: 0 };
  const a = grade(s, e, by, 9e9);
  assert.deepEqual([a.right, a.total, a.score, a.pass, a.seconds], [60, 60, 1000, true, 7200]);
  const b = grade({ ...s, answers: Object.fromEntries(items.flatMap((x, i) => (x.s ? [] : [[i, [0]]]))) }, e, by, 1000);
  assert.deepEqual([b.right, b.score, b.pass], [0, 100, false]);
  assert.equal(estimate(42, 60) >= 720, true); assert.equal(estimate(41, 60) >= 720, false);
});
