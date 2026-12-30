"use client";
import { useEffect, useState } from "react";
import { getVideos } from "@/data/videos";
import { Page, PageHeader, Skeleton } from "@/components/VideoGrid";
import Link from "next/link";

export default function YourVideos() {
  const [items, setItems] = useState(null);
  useEffect(() => { getVideos(7, false, 170).then(setItems).catch(() => setItems([])); }, []);
  return (
    <Page>
      <PageHeader title="Your videos" subtitle="Channel content (demo data)">
        <button className="px-4 py-2 bg-black text-white rounded-full text-sm">+ Upload</button>
      </PageHeader>
      {!items && <Skeleton n={2} />}
      {items && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b text-gray-600"><tr><th className="py-2">Video</th><th>Visibility</th><th>Date</th><th>Views</th><th>Likes</th><th></th></tr></thead>
            <tbody>
              {items.map((v, i) => (
                <tr key={v.id} className="border-b">
                  <td className="py-3 flex gap-3 items-center min-w-[260px]">
                    <img src={v.thumbnail} alt="" className="w-28 aspect-video object-cover rounded" />
                    <Link href={`/watch/${v.id}`} className="font-medium line-clamp-2">{v.title}</Link>
                  </td>
                  <td>{i % 3 === 0 ? "Private" : "Public"}</td>
                  <td>{v.date}</td><td>{v.views.replace(" views", "")}</td><td>{v.likes}</td>
                  <td><button onClick={() => setItems(items.filter((x) => x.id !== v.id))} className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p className="py-6 text-gray-600">No videos uploaded.</p>}
        </div>
      )}
    </Page>
  );
}
