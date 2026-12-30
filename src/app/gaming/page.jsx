import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Gaming" subtitle="Gameplays, streams and reviews" skip={130} count={16} badge={undefined} chips={['All', 'Action', 'Racing', 'Minecraft', 'Esports']} />;
}
