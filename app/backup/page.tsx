import type { Metadata } from "next";
import Backup from "@/components/Backup";
export const metadata: Metadata = { title: "Back up progress" };
export default function Page() { return <Backup />; }
