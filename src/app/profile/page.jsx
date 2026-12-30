"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/clientAuth";
import { getVideos } from "@/data/videos";
import { Page, Card, Skeleton } from "@/components/VideoGrid";

export default function Profile() {
  const { user } = useAuth();
  const [tab, setTab] = useState("Videos");
  const [videos, setVideos] = useState(null);
  useEffect(() => { getVideos(8, false, 150).then(setVideos).catch(() => setVideos([])); }, []);
  const name = user?.name || "Shivam Yadav";
  return (
    <Page>
      <div className="h-32 md:h-48 rounded-xl bg-gradient-to-r from-red-500 via-pink-500 to-purple-600" />
      <div className="flex items-center gap-4 mt-4">
        <img src={`https://i.pravatar.cc/160?u=${encodeURIComponent(name)}`} alt="" className="w-20 h-20 md:w-32 md:h-32 rounded-full object-cover" />
        <div>
          <h1 className="text-2xl font-bold">{name}</h1>
          <p className="text-sm text-gray-600">@{name.replace(/\s+/g, "").toLowerCase()} · 12.4K subscribers · 48 videos</p>
          <p className="text-sm text-gray-600 mt-1">Welcome to my channel! New videos every week.</p>
          <button className="mt-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm">Customize channel</button>
        </div>
      </div>
      <div className="flex gap-6 border-b mt-6">
        {["Videos", "Shorts", "Playlists", "About"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`pb-2 text-sm font-medium ${tab === t ? "border-b-2 border-black" : "text-gray-600"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-4">
        {tab === "About" ? (
          <div className="text-sm max-w-xl space-y-2"><p>Joined Jan 3, 2023</p><p>Location: India</p><p>Total views: 1,248,930</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {!videos && <Skeleton n={4} />}
            {videos?.slice(tab === "Videos" ? 0 : 4).map((v) => <Card key={v.id} v={v} />)}
          </div>
        )}
      </div>
    </Page>
  );
}
