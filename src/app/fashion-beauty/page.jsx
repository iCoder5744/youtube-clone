import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return <VideoGrid title="Fashion & Beauty" subtitle="Style, makeup and hauls" skip={50} count={16} badge={undefined} chips={['All', 'Makeup', 'Hairstyles', 'Skincare', 'Outfits']} />;
}
