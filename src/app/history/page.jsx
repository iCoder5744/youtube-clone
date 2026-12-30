import SavedList from "@/components/SavedList";

export default function Page() {
  return <SavedList title="Watch history" subtitle="Videos you watched recently" skip={30} empty="Your watch history is empty." clearLabel="Clear all history" />;
}
