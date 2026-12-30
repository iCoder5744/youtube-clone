"use client";
import { useEffect, useState } from "react";
import { getVideos } from "@/data/videos";
import { Page, PageHeader, Row, Skeleton } from "./VideoGrid";

// History / Watch later / Liked videos: removable list with mock data.
export default function SavedList({ title, subtitle, skip, count = 8, clearLabel = "Clear all", empty }) {
  const [items, setItems] = useState(null);
  useEffect(() => { getVideos(count, false, skip).then(setItems).catch(() => setItems([])); }, [skip, count]);
  return (
    <Page>
      <PageHeader title={title} subtitle={subtitle}>
        {items?.length > 0 && <button onClick={() => setItems([])} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm">{clearLabel}</button>}
      </PageHeader>
      <div className="flex flex-col gap-4 max-w-4xl">
        {!items && <Skeleton n={3} />}
        {items?.length === 0 && <p className="text-gray-600">{empty}</p>}
        {items?.map((v) => <Row key={v.id} v={v} onRemove={() => setItems(items.filter((x) => x.id !== v.id))} />)}
      </div>
    </Page>
  );
}
