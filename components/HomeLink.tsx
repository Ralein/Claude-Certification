"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
/** The site name on the home page, a back button everywhere else. */
export default function HomeLink() {
  return usePathname() === "/" ? <Link href="/" className="brand">Cert Practice</Link> : <Link href="/" className="btn small"><span aria-hidden="true">←&nbsp;</span>Home</Link>;
}
