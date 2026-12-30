import type { Metadata } from "next";
import { Suspense } from "react";
import { fromSlug } from "@/lib/exams";
import { Loading } from "@/components/Status";
import Mock from "@/components/Mock";
type P = { params: Promise<{ exam: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: `${fromSlug((await params).exam)} mock exam` }; }
export default async function Page({ params }: P) { return <Suspense fallback={<Loading />}><Mock code={fromSlug((await params).exam)!} /></Suspense>; }
