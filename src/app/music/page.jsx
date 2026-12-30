import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Music" subtitle="Songs, albums and mixes" skip={40} count={16} badge={undefined} chips={['All', 'Bollywood', 'Pop', 'Lo-fi', 'Live']} />;
}
