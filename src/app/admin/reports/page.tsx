import { adminAnalytics } from "@/lib/data";
import { Card, EmptyState } from "@/components/ui";
export const dynamic = "force-dynamic";
export default async function AdminReportsPage() {
  const a = await adminAnalytics();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Reports</h1>
      <Card>
        <p className="text-3xl font-extrabold text-forest">{a.openReports}</p>
        <p className="text-sm text-muted">Open reports</p>
      </Card>
      {a.openReports === 0 ? <Card><EmptyState title="No open reports" text="User reports of inappropriate content will appear here for review." /></Card> : (
        <Card><p className="text-sm text-muted">There are open reports to review. Individual report details are not listed yet — reviewing a single report still needs a backend list endpoint for reports.</p></Card>
      )}
    </div>
  );
}
