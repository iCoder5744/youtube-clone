"use client";
import { useEffect, useState } from "react";
import { Page, PageHeader } from "@/components/VideoGrid";

const DEFAULTS = { notifications: true, autoplay: true, saveHistory: true, restricted: false, quality: "Auto", language: "English", captions: false };

export default function Settings() {
  const [s, setS] = useState(DEFAULTS);
  const [saved, setSaved] = useState(false);
  useEffect(() => { try { setS({ ...DEFAULTS, ...JSON.parse(localStorage.getItem("yt_settings")) }); } catch {} }, []);
  const set = (k, v) => { const n = { ...s, [k]: v }; setS(n); localStorage.setItem("yt_settings", JSON.stringify(n)); setSaved(true); setTimeout(() => setSaved(false), 1200); };
  const Toggle = ({ k, label, desc }) => (
    <div className="flex items-center justify-between py-3 border-b">
      <div><p className="font-medium text-sm">{label}</p><p className="text-xs text-gray-600">{desc}</p></div>
      <button onClick={() => set(k, !s[k])} className={`w-11 h-6 rounded-full relative transition ${s[k] ? "bg-blue-600" : "bg-gray-300"}`}>
        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${s[k] ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );
  const Select = ({ k, label, options }) => (
    <div className="flex items-center justify-between py-3 border-b">
      <p className="font-medium text-sm">{label}</p>
      <select value={s[k]} onChange={(e) => set(k, e.target.value)} className="border rounded px-2 py-1 text-sm">{options.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  );
  return (
    <Page>
      <PageHeader title="Settings" subtitle={saved ? "Saved ✓" : "Changes are saved automatically"} />
      <div className="max-w-2xl">
        <Toggle k="notifications" label="Notifications" desc="Get notified about subscriptions and replies" />
        <Toggle k="autoplay" label="Autoplay" desc="Play the next video automatically" />
        <Toggle k="saveHistory" label="Save watch history" desc="Use history to improve recommendations" />
        <Toggle k="captions" label="Always show captions" desc="Turn on subtitles when available" />
        <Toggle k="restricted" label="Restricted mode" desc="Hide potentially mature content" />
        <Select k="quality" label="Playback quality" options={["Auto", "1080p", "720p", "480p", "360p"]} />
        <Select k="language" label="Language" options={["English", "हिन्दी", "Español", "Français"]} />
      </div>
    </Page>
  );
}
