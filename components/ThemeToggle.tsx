"use client";
import { useEffect, useState } from "react";
const NEXT = { system: "light", light: "dark", dark: "system" } as const;
const LABEL = { system: "Auto", light: "Light", dark: "Dark" };
type Mode = keyof typeof NEXT;
export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("system");
  useEffect(() => { const t = document.documentElement.dataset.theme; if (t === "light" || t === "dark") setMode(t); }, []);
  const go = () => {
    const m = NEXT[mode]; setMode(m);
    if (m === "system") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = m;
    try { if (m === "system") localStorage.removeItem("cert-theme"); else localStorage.setItem("cert-theme", m); } catch { /* private mode */ }
  };
  return <button type="button" className="btn small" onClick={go} aria-label={`Theme: ${LABEL[mode]}. Change theme`}>Theme: {LABEL[mode]}</button>;
}
