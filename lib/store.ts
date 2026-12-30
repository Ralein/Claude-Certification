"use client";
// Progress lives in this browser only. Question text is never stored, just ids and answers.
import { useSyncExternalStore } from "react";
import type { Attempt, Session, Stat } from "./types.ts";

export type Store = { v: 1; stats: Record<string, Stat>; seen: Record<string, number>; marks: Record<string, 1>; attempts: Attempt[]; active: Record<string, Session> };
const KEY = "cert-practice";
const EMPTY: Store = { v: 1, stats: {}, seen: {}, marks: {}, attempts: [], active: {} };
let cache: Store | null = null;
const subs = new Set<() => void>();

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
export function parseStore(raw: string | null): Store | null {
  try {
    const d: unknown = JSON.parse(raw ?? "");
    if (!isObj(d) || d.v !== 1 || !isObj(d.stats) || !isObj(d.seen) || !isObj(d.marks) || !isObj(d.active) || !Array.isArray(d.attempts)) return null;
    return d as Store;
  } catch { return null; }
}
export function getStore(): Store {
  if (typeof window === "undefined") return EMPTY;
  return (cache ??= parseStore(safeGet()) ?? EMPTY);
}
function safeGet() { try { return localStorage.getItem(KEY); } catch { return null; } }

export function update(fn: (s: Store) => Partial<Store>) {
  const s = getStore();
  cache = { ...s, ...fn(s) };
  try { localStorage.setItem(KEY, JSON.stringify(cache)); }
  catch {
    // Storage full: keep the newest attempts and try once more.
    cache = { ...cache, attempts: cache.attempts.slice(0, 10) };
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: progress lasts for this visit */ }
  }
  subs.forEach((f) => f());
}
function subscribe(f: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; f(); } };
  subs.add(f); window.addEventListener("storage", onStorage);
  return () => { subs.delete(f); window.removeEventListener("storage", onStorage); };
}
export const useStore = () => useSyncExternalStore(subscribe, getStore, () => EMPTY);
/** False during server render and first paint, true once saved progress can be read. */
export const useReady = () => useSyncExternalStore(() => () => {}, () => true, () => false);

export function recordAnswers(rows: { id: string; ok: boolean }[]) {
  update((s) => {
    const stats = { ...s.stats }, seen = { ...s.seen };
    for (const { id, ok } of rows) {
      const p = stats[id] ?? { r: 0, w: 0, last: 0, t: 0 };
      stats[id] = { r: p.r + (ok ? 1 : 0), w: p.w + (ok ? 0 : 1), last: ok ? 1 : 0, t: Date.now() };
      seen[id] = (seen[id] ?? 0) + 1;
    }
    return { stats, seen };
  });
}
export const toggleMark = (id: string) => update((s) => { const marks = { ...s.marks }; if (marks[id]) delete marks[id]; else marks[id] = 1; return { marks }; });
export const setActive = (exam: string, sess: Session | null) => update((s) => { const active = { ...s.active }; if (sess) active[exam] = sess; else delete active[exam]; return { active }; });
export const addAttempt = (a: Attempt) => update((s) => (s.attempts.some((x) => x.id === a.id) ? {} : { attempts: [a, ...s.attempts].slice(0, 60) }));
