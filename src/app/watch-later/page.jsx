import SavedList from "@/components/SavedList";

export default function Page() {
  return <SavedList title="Watch later" subtitle="Videos you saved for later" skip={60} empty="No videos saved for later." clearLabel="Clear list" />;
}
