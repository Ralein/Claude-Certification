import type { Metadata } from "next";
import { Suspense } from "react";
import { fromSlug } from "@/lib/exams";
import { Loading } from "@/components/Status";
import Practice from "@/components/Practice";
type P = { params: Promise<{ exam: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: `${fromSlug((await params).exam)} practice` }; }
export default async function Page({ params }: P) { return <Suspense fallback={<Loading />}><Practice code={fromSlug((await params).exam)!} /></Suspense>; }
