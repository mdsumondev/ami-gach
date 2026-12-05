import { getXpRules } from "@/lib/data";
import { Card } from "@/components/ui";
import XpRulesForm from "@/components/admin/XpRulesForm";
export const dynamic = "force-dynamic";
export default async function AdminSettingsPage() {
  const rules = await getXpRules();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Settings</h1>
      <Card>
        <h2 className="font-bold text-forest">XP rules (configurable)</h2>
        <div className="mt-3"><XpRulesForm initial={rules} /></div>
      </Card>
      <Card>
        <h2 className="font-bold text-forest">Environment</h2>
        <p className="mt-2 text-sm text-muted">Database mode: <strong className="text-ink">{process.env.MONGODB_URI ? "MongoDB Atlas (live)" : "Demo mode (in-memory seed data)"}</strong></p>
        <p className="text-sm text-muted">Image uploads: <strong className="text-ink">{process.env.CLOUDINARY_CLOUD_NAME ? "Cloudinary configured" : "Not configured — URL input + local preview"}</strong></p>
        <p className="text-sm text-muted">Google OAuth: <strong className="text-ink">{process.env.GOOGLE_CLIENT_ID ? "Configured" : "Not configured"}</strong></p>
      </Card>
    </div>
  );
}
