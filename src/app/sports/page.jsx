import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Sports" subtitle="Highlights and live matches" skip={190} count={16} badge={undefined} chips={['All', 'Cricket', 'Football', 'Kabaddi', 'Tennis']} />;
}
