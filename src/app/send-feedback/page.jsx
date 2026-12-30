"use client";
import { useState } from "react";
import { Page, PageHeader } from "@/components/VideoGrid";

export default function SendFeedback() {
  const [type, setType] = useState("Suggestion");
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const all = JSON.parse(localStorage.getItem("yt_feedback") || "[]");
    localStorage.setItem("yt_feedback", JSON.stringify([...all, { type, msg, at: new Date().toISOString() }]));
    setMsg(""); setDone(true);
  };
  return (
    <Page>
      <PageHeader title="Send feedback" subtitle="Tell us what you think" />
      {done ? (
        <div className="max-w-xl p-4 bg-green-50 text-green-800 rounded-xl">Thanks! Your feedback was submitted. <button onClick={() => setDone(false)} className="underline ml-2">Send another</button></div>
      ) : (
        <form onSubmit={submit} className="max-w-xl flex flex-col gap-3">
          <select value={type} onChange={(e) => setType(e.target.value)} className="border rounded px-3 py-2">
            {["Suggestion", "Bug report", "Compliment", "Other"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <textarea required value={msg} onChange={(e) => setMsg(e.target.value)} rows={6} placeholder="Describe your feedback" className="border rounded px-3 py-2 outline-none" />
          <button className="self-start px-5 py-2 bg-blue-600 text-white rounded-full">Submit</button>
        </form>
      )}
    </Page>
  );
}
