"use client";

import { useEffect, useRef, useState } from "react";
import { getVideos } from "@/data/videos";
import SmartVideo from "@/components/SmartVideo";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import CommentIcon from "@mui/icons-material/Comment";
import ShareIcon from "@mui/icons-material/Share";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

function Short({ short, muted, setMuted }) {
  const ref = useRef(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => { setMuted(true); el.muted = true; el.play().catch(() => {}); });
        else { el.pause(); el.currentTime = 0; }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="h-[calc(100vh-56px)] snap-start flex items-center justify-center gap-4">
      <div className="relative h-[92%] aspect-[9/16] max-w-full bg-black rounded-2xl overflow-hidden">
        <SmartVideo
          ref={ref}
          sources={short.sources}
          poster={short.thumbnail}
          loop
          playsInline
          muted={muted}
          onClick={(e) => (e.currentTarget.paused ? e.currentTarget.play() : e.currentTarget.pause())}
          className="w-full h-full object-cover cursor-pointer"
        />
        <button onClick={() => setMuted(!muted)} className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-2">
          {muted ? <VolumeOffIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
          <div className="flex items-center gap-2 mb-1"><img src={short.avatar} alt="" className="w-8 h-8 rounded-full object-cover" /><p className="font-semibold text-sm">{short.handle}</p></div>
          <p className="text-sm line-clamp-2">{short.title}</p>
          <p className="text-xs opacity-80">{short.views}</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 items-center text-black text-xs">
        <button onClick={() => setLiked(!liked)} className="flex flex-col items-center">
          <span className={`p-3 rounded-full ${liked ? "bg-blue-100 text-blue-600" : "bg-gray-100"}`}><ThumbUpIcon /></span>{short.likes}
        </button>
        <button className="flex flex-col items-center"><span className="p-3 rounded-full bg-gray-100"><ThumbDownIcon /></span>Dislike</button>
        <button className="flex flex-col items-center"><span className="p-3 rounded-full bg-gray-100"><CommentIcon /></span>{short.comments}</button>
        <button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="flex flex-col items-center"><span className="p-3 rounded-full bg-gray-100"><ShareIcon /></span>Share</button>
      </div>
    </section>
  );
}

export default function Shorts() {
  const [muted, setMuted] = useState(false);
  const [shorts, setShorts] = useState(null);
  useEffect(() => { getVideos(12, true).then(setShorts).catch(() => setShorts([])); }, []);
  if (!shorts) return <div className="p-10 text-black">Loading shorts…</div>;
  return (
    <div className="h-[calc(100vh-56px)] overflow-y-scroll snap-y snap-mandatory bg-white" style={{ scrollbarWidth: "none" }}>
      {shorts.map((s) => <Short key={s.id} short={s} muted={muted} setMuted={setMuted} />)}
    </div>
  );
}
