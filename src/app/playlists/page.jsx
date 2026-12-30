"use client";
import { useEffect, useState } from "react";
import { getVideos } from "@/data/videos";
import { Page, PageHeader, Skeleton } from "@/components/VideoGrid";
import Link from "next/link";
import PlaylistPlayIcon from "@mui/icons-material/PlaylistPlay";

const NAMES = ["Favorites", "Workout mix", "Coding music", "Road trip", "Movie night", "Study focus", "Comedy", "Old songs"];

export default function Playlists() {
  const [vids, setVids] = useState(null);
  const [lists, setLists] = useState(null);
  const [name, setName] = useState("");
  useEffect(() => {
    getVideos(NAMES.length, false, 120).then((v) => {
      setVids(v);
      setLists(v.map((x, i) => ({ id: x.id, name: NAMES[i], count: 4 + ((i * 7) % 30), thumb: x.thumbnail, first: x.id })));
    }).catch(() => setLists([]));
  }, []);
  return (
    <Page>
      <PageHeader title="Playlists" subtitle="Your saved collections">
        <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) { setLists([{ id: "n" + Date.now(), name, count: 0, thumb: "", first: vids?.[0]?.id }, ...lists]); setName(""); } }} className="flex gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New playlist name" className="border rounded-full px-3 py-1.5 text-sm outline-none" />
          <button className="px-4 py-1.5 bg-black text-white rounded-full text-sm">Create</button>
        </form>
      </PageHeader>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {!lists && <Skeleton n={4} />}
        {lists?.map((l) => (
          <Link key={l.id} href={l.first ? `/watch/${l.first}` : "#"}>
            <div className="relative pb-[56.25%] bg-gray-200 rounded-xl overflow-hidden">
              {l.thumb && <img src={l.thumb} alt="" className="absolute w-full h-full object-cover" />}
              <div className="absolute right-0 top-0 bottom-0 w-2/5 bg-black/70 text-white flex flex-col items-center justify-center text-sm">
                <span className="font-bold">{l.count}</span><PlaylistPlayIcon />
              </div>
            </div>
            <h3 className="font-semibold mt-2 text-sm">{l.name}</h3>
            <p className="text-xs text-gray-600">Private · Updated recently</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
