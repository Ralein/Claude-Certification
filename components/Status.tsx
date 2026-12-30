export function Loading() { return <p className="muted" role="status">Loading questions…</p>; }
export function LoadError({ retry }: { retry: () => void }) {
  return <div className="card" role="alert"><p>The questions didn’t load. Check your connection, then try again.</p><button className="btn" onClick={retry}>Try again</button></div>;
}
