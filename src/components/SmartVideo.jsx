"use client";
import { forwardRef, useState } from "react";

// <video> that falls back to the next source when one fails to load.
const SmartVideo = forwardRef(function SmartVideo({ sources, autoPlayMuted, ...props }, ref) {
  const [i, setI] = useState(0);
  return (
    <video
      ref={ref}
      key={i}
      src={sources[Math.min(i, sources.length - 1)]}
      onError={() => setI((n) => (n + 1 < sources.length ? n + 1 : n))}
      onLoadedData={(e) => {
        if (props.autoPlay) e.currentTarget.play().catch(() => { e.currentTarget.muted = true; e.currentTarget.play().catch(() => {}); });
      }}
      {...props}
    />
  );
});
export default SmartVideo;
