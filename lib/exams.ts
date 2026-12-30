import data from "../data/blueprint.json" with { type: "json" };
import type { Exam } from "./types.ts";
export const EXAMS = data as unknown as Record<string, Exam>;
export const CODES = Object.keys(EXAMS);
export const slug = (code: string) => code.toLowerCase();
export const fromSlug = (s: string) => CODES.find((c) => slug(c) === s.toLowerCase());
