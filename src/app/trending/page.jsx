import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Trending" subtitle="What's popular right now" skip={10} count={16} badge={undefined} chips={['Now', 'Music', 'Gaming', 'Movies']} />;
}
