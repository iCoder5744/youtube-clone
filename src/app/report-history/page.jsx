import { Page, PageHeader } from "@/components/VideoGrid";

const REPORTS = [
  { id: "R-1042", item: "Comment on “Chase Full Movie”", reason: "Spam or misleading", date: "Dec 21, 2026", status: "Action taken" },
  { id: "R-1037", item: "Video “Free gift cards 2026”", reason: "Scam", date: "Dec 14, 2026", status: "Removed" },
  { id: "R-1021", item: "Channel “DailyDeals”", reason: "Impersonation", date: "Nov 30, 2026", status: "No violation found" },
  { id: "R-1009", item: "Comment on “Ram Setu”", reason: "Hateful or abusive", date: "Nov 12, 2026", status: "Action taken" },
  { id: "R-0988", item: "Video “Top 10 tricks”", reason: "Misinformation", date: "Oct 29, 2026", status: "In review" },
];
const color = { "Action taken": "bg-green-100 text-green-800", Removed: "bg-green-100 text-green-800", "In review": "bg-yellow-100 text-yellow-800" };

export default function ReportHistory() {
  return (
    <Page>
      <PageHeader title="Report history" subtitle="Content you reported and the outcome" />
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b text-gray-600"><tr><th className="py-2">ID</th><th>Reported item</th><th>Reason</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {REPORTS.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="py-3">{r.id}</td><td>{r.item}</td><td>{r.reason}</td><td>{r.date}</td>
                <td><span className={`px-2 py-1 rounded-full text-xs ${color[r.status] || "bg-gray-100"}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
