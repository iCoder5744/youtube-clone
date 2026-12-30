"use client";
import { useState } from "react";
import { Page, PageHeader } from "@/components/VideoGrid";

const FAQ = [
  ["How do I upload a video?", "Click Create in the top bar, choose Upload video and pick a file from your device."],
  ["How do I subscribe to a channel?", "Open any video and press the Subscribe button under the player."],
  ["How do I create a playlist?", "Go to Playlists in the sidebar, type a name and press Create."],
  ["How do I clear my watch history?", "Open History and press Clear all history."],
  ["Why is my video buffering?", "Check your internet connection or lower the playback quality in Settings."],
  ["How do I change my account?", "Open the profile menu in the top right and choose Switch account."],
  ["How do I report a problem?", "Use Send Feedback in the sidebar and describe what went wrong."],
];

export default function Help() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(0);
  const list = FAQ.filter(([a, b]) => (a + b).toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <PageHeader title="Help center" subtitle="Find answers to common questions" />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search help" className="w-full max-w-2xl border rounded-full px-4 py-2 mb-4 outline-none" />
      <div className="max-w-2xl divide-y border rounded-xl">
        {list.map(([a, b], i) => (
          <div key={a} className="p-4">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full text-left font-medium flex justify-between">{a}<span>{open === i ? "−" : "+"}</span></button>
            {open === i && <p className="text-sm text-gray-700 mt-2">{b}</p>}
          </div>
        ))}
        {list.length === 0 && <p className="p-4 text-gray-600">No results.</p>}
      </div>
    </Page>
  );
}
