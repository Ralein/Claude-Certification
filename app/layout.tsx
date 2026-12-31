import type { Metadata, Viewport } from "next";
import Link from "next/link";
import HomeLink from "@/components/HomeLink";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cert Practice: Claude exams", template: "%s | Cert Practice" },
  description: "Unofficial timed practice for the four Claude certification exams.",
};
export const viewport: Viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f4f6f5" }, { media: "(prefers-color-scheme: dark)", color: "#111716" }],
};
const themeScript = `try{var t=localStorage.getItem("cert-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top"><div className="wrap bar">
          <HomeLink />
          <nav aria-label="Main"><Link href="/backup">Backup</Link><ThemeToggle /></nav>
        </div></header>
        <main id="main" className="wrap">{children}</main>
        <footer className="wrap foot">Unofficial study tool, not made or endorsed by Anthropic. All questions are original, written from the public exam guides and documentation.</footer>
      </body>
    </html>
  );
}
