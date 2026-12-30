import type { Metadata } from "next";
import { Suspense } from "react";
import { fromSlug } from "@/lib/exams";
import { Loading } from "@/components/Status";
import Hub from "@/components/Hub";
type P = { params: Promise<{ exam: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: `${fromSlug((await params).exam)} overview` }; }
export default async function Page({ params }: P) { return <Suspense fallback={<Loading />}><Hub code={fromSlug((await params).exam)!} /></Suspense>; }
