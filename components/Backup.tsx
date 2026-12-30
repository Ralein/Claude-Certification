"use client";
import { useState } from "react";
import { getStore, parseStore, update, useReady, useStore } from "@/lib/store";
export default function Backup() {
  const s = useStore(), ready = useReady(), [msg, setMsg] = useState("");
  const save = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getStore())], { type: "application/json" })), a = document.createElement("a");
    a.href = url; a.download = `cert-practice-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setMsg("Backup file downloaded.");
  };
  const load = async (f?: File) => {
    if (!f) return;
    const d = parseStore(await f.text());
    if (!d) return setMsg("That file isn’t a Cert Practice backup. Nothing was changed.");
    if (window.confirm(`Replace the progress in this browser with the backup (${Object.keys(d.stats).length} questions answered, ${d.attempts.length} mock exams)?`)) { update(() => d); setMsg("Progress restored."); }
  };
  return (
    <div className="narrow"><h1>Back up your progress</h1><p className="lead">Your progress is saved only in this browser. To use another phone or laptop, download a backup here and restore it there.</p>
      <p>{ready ? `This browser has ${Object.keys(s.stats).length} answered questions and ${s.attempts.length} mock ${s.attempts.length === 1 ? "exam" : "exams"}.` : "Loading progress…"}</p>
      <div className="actions"><button className="btn primary" onClick={save}>Download backup</button><label className="btn file">Restore from file<input type="file" accept="application/json,.json" onChange={(e) => { void load(e.target.files?.[0]); e.target.value = ""; }} /></label></div>
      <p role="status">{msg}</p></div>
  );
}
