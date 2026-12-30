import Link from "next/link";
export default function NotFound() { return <div className="card"><h1>Page not found</h1><p>Check the address, or pick an exam from the home page.</p><Link className="btn" href="/">See all exams</Link></div>; }
