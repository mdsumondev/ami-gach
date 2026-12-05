import { adminAnalytics } from "@/lib/data";
import { Card } from "@/components/ui";
import ImpactChart from "@/components/ImpactChart";
export const dynamic = "force-dynamic";
export default async function AdminOverview() {
  const a = await adminAnalytics();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Admin overview</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card><p className="text-3xl font-extrabold text-forest">{a.totalTrees}</p><p className="text-sm text-muted">Total trees</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.verifiedTrees}</p><p className="text-sm text-muted">Verified trees</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.pendingTrees}</p><p className="text-sm text-muted">Pending verification</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.rejectedTrees}</p><p className="text-sm text-muted">Rejected trees</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.activePlanters}</p><p className="text-sm text-muted">Active planters</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.communityForests}</p><p className="text-sm text-muted">Community forests</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.adoptionRequests}</p><p className="text-sm text-muted">Adoption requests</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.totalXp}</p><p className="text-sm text-muted">Total XP awarded</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{a.openReports}</p><p className="text-sm text-muted">Open reports</p></Card>
      </div>
      <Card>
        <h2 className="font-bold text-forest">Monthly planting activity</h2>
        <p className="text-xs text-muted">Database-driven counts by month.</p>
        <div className="mt-4"><ImpactChart monthly={a.monthlyPlanting as Array<{ _id: number; count: number }>} /></div>
      </Card>
    </div>
  );
}
