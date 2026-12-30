import type { Metadata } from "next";
import { Suspense } from "react";
import { fromSlug } from "@/lib/exams";
import { Loading } from "@/components/Status";
import Results from "@/components/Results";
type P = { params: Promise<{ exam: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: `${fromSlug((await params).exam)} result` }; }
export default async function Page({ params }: P) { return <Suspense fallback={<Loading />}><Results code={fromSlug((await params).exam)!} /></Suspense>; }
