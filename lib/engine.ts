// Pure exam logic: no browser APIs, so it can be tested on its own.
import type { Attempt, DomainScore, Exam, FormItem, Question, Session } from "./types.ts";

export type Rng = () => number;

export function shuffle<T>(list: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Splits n items by weight so the parts always add up to exactly n (largest remainder). */
export function allocate(n: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => (n * w) / sum), out = raw.map(Math.floor);
  let left = n - out.reduce((a, b) => a + b, 0);
  for (const [, i] of raw.map((r, i) => [r - out[i], i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1])) if (left-- > 0) out[i]++;
  return out;
}

/** Picks n questions, least-seen first, spread evenly across objectives. */
export function pick(pool: Question[], n: number, seen: Record<string, number>, rng: Rng, taken: Set<string>): Question[] {
  const groups = new Map<string, Question[]>();
  for (const q of shuffle(pool, rng)) if (!taken.has(q.id)) groups.set(q.objective, [...(groups.get(q.objective) ?? []), q]);
  const lists = shuffle([...groups.values()], rng).map((g) => g.sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0)));
  const out: Question[] = [];
  for (let round = 0; out.length < n && lists.some((l) => l.length > round); round++)
    for (const l of lists) if (out.length < n && l[round]) { out.push(l[round]); taken.add(l[round].id); }
  return out;
}

export function assemble(bank: Question[], exam: Exam, seen: Record<string, number> = {}, rng: Rng = Math.random): FormItem[] {
  const taken = new Set<string>();
  const item = (q: Question, s: boolean): FormItem => ({ q: q.id, s, o: shuffle(q.options.map((_, i) => i), rng) });
  const weights = exam.domains.map((d) => d.weight);
  const perDomain = allocate(exam.scored, weights);

  if (exam.scenarios && exam.scenarioDraw) {
    const drawn = shuffle(exam.scenarios, rng).slice(0, exam.scenarioDraw);
    const room = new Map(drawn.map((s) => [s.id, exam.scored / drawn.length]));
    const cell = new Map<string, number>();
    exam.domains.forEach((d, di) => {
      for (let k = 0; k < perDomain[di]; k++) {
        const best = drawn.filter((s) => room.get(s.id)! > 0)
          .map((s) => ({ s, v: (s.primary.includes(d.id) ? 2 : 1) / ((cell.get(`${s.id}:${d.id}`) ?? 0) + 1) }))
          .sort((a, b) => b.v - a.v || room.get(b.s.id)! - room.get(a.s.id)!)[0].s;
        cell.set(`${best.id}:${d.id}`, (cell.get(`${best.id}:${d.id}`) ?? 0) + 1);
        room.set(best.id, room.get(best.id)! - 1);
      }
    });
    return drawn.flatMap((s) => shuffle(exam.domains.flatMap((d) =>
      pick(bank.filter((q) => q.scenario === s.id && q.domain === d.id), cell.get(`${s.id}:${d.id}`) ?? 0, seen, rng, taken)), rng).map((q) => item(q, true)));
  }

  const from = (counts: number[], s: boolean) => exam.domains.flatMap((d, i) => pick(bank.filter((q) => q.domain === d.id), counts[i], seen, rng, taken).map((q) => item(q, s)));
  return shuffle([...from(perDomain, true), ...from(allocate(exam.items - exam.scored, weights), false)], rng);
}

export const correctSet = (q: Question) => q.options.flatMap((o, i) => (o.ok ? [i] : []));

/** All-or-nothing: every correct option chosen and nothing else. */
export function isRight(q: Question, sel: number[] | undefined): boolean {
  const c = correctSet(q);
  return !!sel && sel.length === c.length && c.every((i) => sel.includes(i));
}

/** Anthropic does not publish its raw-to-scaled conversion. This straight line is only an estimate. */
export const estimate = (right: number, total: number) => (total ? Math.round(100 + (900 * right) / total) : 100);

export function grade(s: Session, exam: Exam, byId: Map<string, Question>, now: number): Attempt {
  const domains: DomainScore[] = exam.domains.map((d) => ({ id: d.id, right: 0, total: 0 }));
  let right = 0, total = 0;
  s.items.forEach((it, i) => {
    const q = byId.get(it.q);
    if (!it.s || !q) return;
    const d = domains[q.domain - 1], ok = isRight(q, s.answers[i]);
    total++; d.total++;
    if (ok) { right++; d.right++; }
  });
  const score = estimate(right, total);
  return { id: s.id, exam: s.exam, at: s.startedAt, seconds: Math.round((Math.min(now, s.endsAt) - s.startedAt) / 1000), items: s.items, answers: s.answers, flags: s.flags, right, total, score, pass: score >= exam.passing, domains };
}
