import SavedList from "@/components/SavedList";

export default function Page() {
  return <SavedList title="Liked videos" subtitle="Videos you gave a thumbs up" skip={90} empty="You haven't liked any videos yet." clearLabel="Unlike all" />;
}
