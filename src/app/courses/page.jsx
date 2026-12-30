import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Courses" subtitle="Learn something new" skip={20} count={16} badge={undefined} chips={['All', 'Coding', 'Design', 'Business', 'Languages']} />;
}
