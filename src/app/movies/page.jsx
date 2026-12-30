import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Movies" subtitle="Full-length movies to watch" skip={70} count={16} badge={undefined} chips={['All', 'Action', 'Comedy', 'Drama', 'Thriller']} />;
}
