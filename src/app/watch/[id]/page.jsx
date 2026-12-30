"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { getVideo, getVideos } from "@/data/videos";
import SmartVideo from "@/components/SmartVideo";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownOutlinedIcon from "@mui/icons-material/ThumbDownOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";

export default function Watch({ params }) {
  const { id } = use(params);
  const [video, setVideo] = useState(undefined);
  const [related, setRelated] = useState([]);
  useEffect(() => {
    setVideo(undefined);
    getVideo(id).then(setVideo).catch(() => setVideo(null));
    getVideos(10).then(setRelated).catch(() => {});
    window.scrollTo(0, 0);
  }, [id]);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [comments, setComments] = useState(["Great video!", "Loved this one."]);
  const [text, setText] = useState("");

  if (video === undefined) return <div className="p-10 text-black bg-white min-h-screen">Loading…</div>;
  if (!video) return <div className="p-10 text-black">Video not found. <Link href="/" className="text-blue-600">Go home</Link></div>;


  return (
    <div className="flex flex-col lg:flex-row gap-6 p-3 md:p-6 text-black bg-white min-h-screen">
      <div className="flex-1 min-w-0">
        <SmartVideo key={video.id} sources={video.sources} poster={video.thumbnail} controls autoPlay playsInline className="w-full aspect-video bg-black rounded-xl" />
        <h1 className="text-xl font-bold mt-3">{video.title}</h1>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <div className="flex items-center gap-3">
            <img src={video.avatar} alt={video.uploader} className="w-10 h-10 rounded-full object-cover bg-gray-300" />
            <div>
              <p className="font-semibold text-sm">{video.uploader}</p>
              <p className="text-xs text-gray-600">{video.subs} subscribers</p>
            </div>
            <button onClick={() => setSubscribed(!subscribed)} className={`px-4 py-2 rounded-full text-sm font-medium ${subscribed ? "bg-gray-100" : "bg-black text-white"}`}>
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-gray-100 rounded-full overflow-hidden">
              <button onClick={() => setLiked(!liked)} className="px-4 py-2 flex items-center gap-1 hover:bg-gray-200 text-sm">
                {liked ? <ThumbUpIcon fontSize="small" /> : <ThumbUpOutlinedIcon fontSize="small" />} {video.likes}
              </button>
              <button className="px-3 py-2 border-l border-gray-300 hover:bg-gray-200"><ThumbDownOutlinedIcon fontSize="small" /></button>
            </div>
            <button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm flex items-center gap-1">
              <ShareOutlinedIcon fontSize="small" /> Share
            </button>
          </div>
        </div>
        <div className="bg-gray-100 rounded-xl p-3 mt-4 text-sm">
          <p className="font-semibold">{video.views} · {video.date}</p>
          <p className="mt-1">{video.description}</p>
          <p className="mt-1 text-blue-700">{video.tags.map((t) => `#${t}`).join(" ")}</p>
        </div>
        <div className="mt-6">
          <h2 className="font-bold mb-3">{comments.length} Comments</h2>
          <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) { setComments([text, ...comments]); setText(""); } }} className="flex gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-gray-300 shrink-0" />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..." className="flex-1 border-b border-gray-300 outline-none focus:border-black py-1" />
            <button className="px-4 py-1 rounded-full bg-blue-600 text-white text-sm">Comment</button>
          </form>
          {comments.map((c, i) => (
            <div key={i} className="flex gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-gray-300 shrink-0" />
              <p className="text-sm">{c}</p>
            </div>
          ))}
        </div>
      </div>
      <aside className="lg:w-[380px] flex flex-col gap-3">
        {related.filter((v) => v.id !== id).map((v) => (
          <Link key={v.id} href={`/watch/${v.id}`} className="flex gap-2">
            <img src={v.thumbnail} alt={v.title} className="w-40 aspect-video object-cover rounded-lg shrink-0" />
            <div>
              <h3 className="text-sm font-semibold line-clamp-2">{v.title}</h3>
              <p className="text-xs text-gray-600">{v.uploader}</p>
              <p className="text-xs text-gray-500">{v.views} · {v.date}</p>
            </div>
          </Link>
        ))}
      </aside>
    </div>
  );
}
