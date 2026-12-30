"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getVideos } from "@/data/videos";
import CloseIcon from "@mui/icons-material/Close";

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div>
        <h1 className="text-2xl font-bold text-black">{title}</h1>
        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
      </div>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}

export function Page({ children }) {
  return <div className="p-4 md:p-6 bg-white min-h-screen text-black">{children}</div>;
}

export function Skeleton({ n = 6 }) {
  return Array.from({ length: n }).map((_, i) => (
    <div key={i} className="animate-pulse"><div className="pb-[56.25%] bg-gray-200 rounded-xl" /><div className="h-4 bg-gray-200 rounded mt-3 w-3/4" /></div>
  ));
}

export function Card({ v, badge, extra, onRemove }) {
  return (
    <div className="relative group">
      <Link href={`/watch/${v.id}`} className="block">
        <div className="relative pb-[56.25%]">
          <img src={v.thumbnail} alt={v.title} className="absolute w-full h-full object-cover rounded-xl bg-gray-200" />
          <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">{badge || v.duration}</span>
        </div>
        <div className="flex gap-2 mt-2">
          <img src={v.avatar} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
          <div>
            <h3 className="text-sm font-bold line-clamp-2">{v.title}</h3>
            <p className="text-xs text-gray-600">{v.uploader}</p>
            <p className="text-xs text-gray-500">{v.views} · {v.date}</p>
            {extra}
          </div>
        </div>
      </Link>
      {onRemove && (
        <button onClick={onRemove} title="Remove" className="absolute top-1 right-1 bg-white/90 rounded-full p-1 opacity-0 group-hover:opacity-100 shadow"><CloseIcon fontSize="small" /></button>
      )}
    </div>
  );
}

export function Row({ v, onRemove, extra }) {
  return (
    <div className="flex gap-3 items-start">
      <Link href={`/watch/${v.id}`} className="relative w-40 sm:w-60 shrink-0 aspect-video">
        <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover rounded-xl bg-gray-200" />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">{v.duration}</span>
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/watch/${v.id}`}><h3 className="font-semibold line-clamp-2">{v.title}</h3></Link>
        <p className="text-xs text-gray-600 mt-1">{v.uploader} · {v.views}</p>
        <p className="text-xs text-gray-500 line-clamp-2 mt-1 hidden sm:block">{v.description}</p>
        {extra}
      </div>
      {onRemove && <button onClick={onRemove} title="Remove" className="p-1 hover:bg-gray-100 rounded-full"><CloseIcon fontSize="small" /></button>}
    </div>
  );
}

// Category feed (Trending, Music, Gaming, ...). Each page uses its own slice of data.
export default function VideoGrid({ title, subtitle, skip, count = 12, badge, chips = [] }) {
  const [videos, setVideos] = useState(null);
  const [chip, setChip] = useState(0);
  useEffect(() => { getVideos(count, false, skip).then(setVideos).catch(() => setVideos([])); }, [skip, count]);
  const shown = videos && chip ? [...videos].reverse() : videos;
  return (
    <Page>
      <PageHeader title={title} subtitle={subtitle} />
      {chips.length > 0 && (
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {chips.map((c, i) => (
            <button key={c} onClick={() => setChip(i)} className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${i === chip ? "bg-black text-white" : "bg-gray-100 hover:bg-gray-200"}`}>{c}</button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {!shown && <Skeleton />}
        {shown?.length === 0 && <p>Could not load videos. Check your internet.</p>}
        {shown?.map((v) => <Card key={v.id} v={v} badge={badge} />)}
      </div>
    </Page>
  );
}
