"use client";
import { useEffect, useState } from "react";
import { getChannels, getVideos } from "@/data/videos";
import { Page, PageHeader, Card, Skeleton } from "@/components/VideoGrid";

export default function Subscriptions() {
  const [channels, setChannels] = useState([]);
  const [videos, setVideos] = useState(null);
  useEffect(() => {
    getChannels(10, 5).then(setChannels).catch(() => {});
    getVideos(12, false, 140).then(setVideos).catch(() => setVideos([]));
  }, []);
  return (
    <Page>
      <PageHeader title="Subscriptions" subtitle="Latest from channels you follow" />
      <div className="flex gap-5 overflow-x-auto pb-3 mb-4">
        {channels.map((c) => (
          <div key={c.id} className="flex flex-col items-center w-20 shrink-0 text-center">
            <img src={c.avatar} alt={c.name} className="w-16 h-16 rounded-full object-cover bg-gray-200" />
            <span className="text-xs mt-1 line-clamp-2">{c.name}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {!videos && <Skeleton />}
        {videos?.map((v) => <Card key={v.id} v={v} />)}
      </div>
    </Page>
  );
}
