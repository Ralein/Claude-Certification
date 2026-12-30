"use client";
import { useEffect, useState } from "react";
import type { Question } from "./types.ts";

const cache = new Map<string, Promise<Question[]>>();
export function loadBank(code: string): Promise<Question[]> {
  let p = cache.get(code);
  if (!p) {
    p = fetch(`/data/${code}.json`).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() as Promise<Question[]>; });
    p.catch(() => cache.delete(code));
    cache.set(code, p);
  }
  return p;
}
export type Bank = { list: Question[]; byId: Map<string, Question> };
export function useBank(code: string): { bank: Bank | null; error: boolean; retry: () => void } {
  const [bank, setBank] = useState<Bank | null>(null), [error, setError] = useState(false), [n, setN] = useState(0);
  useEffect(() => {
    let live = true; setError(false);
    loadBank(code).then((list) => { if (live) setBank({ list, byId: new Map(list.map((q) => [q.id, q])) }); }, () => { if (live) setError(true); });
    return () => { live = false; };
  }, [code, n]);
  return { bank, error, retry: () => setN((x) => x + 1) };
}
