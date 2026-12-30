import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Podcasts" subtitle="Episodes to listen to" skip={80} count={16} badge={undefined} chips={['All', 'Comedy', 'Tech', 'True crime', 'Health']} />;
}
