/** Renders question text, turning `backticks` into code. */
export default function Text({ children }: { children: string }) {
  return <>{children.split(/(`[^`]+`)/g).map((p, i) => (p.length > 2 && p.startsWith("`") && p.endsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p))}</>;
}
