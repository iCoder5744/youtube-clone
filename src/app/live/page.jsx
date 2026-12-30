import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Live" subtitle="Streaming right now" skip={100} count={16} badge={'LIVE'} chips={['All', 'Gaming', 'News', 'Music']} />;
}
