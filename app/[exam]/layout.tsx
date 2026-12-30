import { notFound } from "next/navigation";
import { CODES, fromSlug, slug } from "@/lib/exams";
export const dynamicParams = false;
export const generateStaticParams = () => CODES.map((c) => ({ exam: slug(c) }));
export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ exam: string }> }) {
  if (!fromSlug((await params).exam)) notFound();
  return children;
}
