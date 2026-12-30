import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Shopping" subtitle="Products featured by creators" skip={110} count={16} badge={undefined} chips={['All', 'Gadgets', 'Fashion', 'Home', 'Beauty']} />;
}
