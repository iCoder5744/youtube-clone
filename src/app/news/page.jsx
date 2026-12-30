import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="News" subtitle="Latest headlines" skip={160} count={16} badge={undefined} chips={['All', 'India', 'World', 'Business', 'Tech']} />;
}
