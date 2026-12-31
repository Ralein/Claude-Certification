export type Option = { t: string; ok: boolean; why: string };
export type Question = {
  id: string; domain: number; objective: string; scenario?: number; difficulty: "easy" | "medium" | "hard";
  stem: string; exhibit?: { title: string; lang?: string; code: string }; options: Option[]; takeaway: string; source: string;
};
export type Domain = { id: number; name: string; weight: number; objectives: { id: string; title: string }[] };
export type Scenario = { id: number; name: string; primary: number[]; text: string };
export type Exam = {
  title: string; short: string; guide: string; items: number; scored: number; minutes: number; fee: number; passing: number;
  scenarioDraw: number | null; scenarios?: Scenario[]; domains: Domain[];
};
/** One question placed on an exam form. `o` is the shuffled option order; `s` is false for hidden unscored items. */
export type FormItem = { q: string; s: boolean; o: number[] };
export type Session = { id: string; exam: string; startedAt: number; endsAt: number; items: FormItem[]; answers: Record<number, number[]>; flags: number[]; cur: number; /** Learn mode: untimed, each answer explained when checked. */ learn?: boolean; checked?: number[] };
export type DomainScore = { id: number; right: number; total: number };
export type Attempt = { id: string; exam: string; at: number; seconds: number; items: FormItem[]; answers: Record<number, number[]>; flags: number[]; right: number; total: number; score: number; pass: boolean; domains: DomainScore[]; learn?: boolean };
export type Stat = { r: number; w: number; last: 0 | 1; t: number };
