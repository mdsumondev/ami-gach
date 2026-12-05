import { Card } from "@/components/ui";
export const metadata = { title: "About — Ami Gach" };
export default function About() {
  return (
    <div className="space-y-8 py-8">
      <h1 className="text-3xl font-extrabold text-forest sm:text-4xl">About Ami Gach</h1>
      <p className="max-w-3xl text-lg text-muted">Ami Gach (আমি গাছ — “I am a tree”) exists to make tree plantation an enjoyable daily habit, not just an environmental duty. Every real tree gets a digital identity, a growth journey, and a story — and every planter gets a community cheering them on.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><h2 className="font-bold text-forest">Our mission</h2><p className="mt-2 text-sm text-muted">Help a million Bangladeshis plant and care for trees they can watch grow — in their yard and on their phone.</p></Card>
        <Card><h2 className="font-bold text-forest">Our vision</h2><p className="mt-2 text-sm text-muted">A greener Bangladesh where every neighbourhood has shade, fruit, clean air — and a community forest of its own.</p></Card>
        <Card><h2 className="font-bold text-forest">Why gamification?</h2><p className="mt-2 text-sm text-muted">Habits stick when they are rewarding. XP, levels, badges and streaks keep planters watering long after the first photo.</p></Card>
      </div>
      <Card>
        <h2 className="font-bold text-forest">How the platform works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
          <li>Create a free account and set up your virtual garden.</li>
          <li>Plant a real tree and register it with photos and location.</li>
          <li>An admin verifies the tree — only verified trees count toward public impact.</li>
          <li>Log care updates (watering, health, photos) to earn XP and grow your virtual tree.</li>
          <li>Adopt trees that need care, join community forests, and take on missions.</li>
        </ol>
      </Card>
      <Card>
        <h2 className="font-bold text-forest">What adoption means</h2>
        <p className="mt-2 text-sm text-muted">Adopting a tree means committing to care for it and follow its journey. It does not transfer legal ownership of land or the tree. Planters, adopters and the platform each have clear care responsibilities, and adoption requests are reviewed by admins.</p>
      </Card>
    </div>
  );
}
