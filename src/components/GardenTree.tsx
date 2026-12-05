// SVG illustration for each virtual-tree growth stage — no emoji, no external assets.
const STAGE_META: Record<string, { label: string; color: string; height: number }> = {
  "Seed": { label: "Seed", color: "#8A6848", height: 18 },
  "Sprout": { label: "Sprout", color: "#4F9B61", height: 34 },
  "Young Tree": { label: "Young Tree", color: "#4F9B61", height: 56 },
  "Growing Tree": { label: "Growing Tree", color: "#174B35", height: 78 },
  "Mature Tree": { label: "Mature Tree", color: "#103B2A", height: 100 },
};
export default function GardenTree({ stage, name }: { stage: string; name: string }) {
  const meta = STAGE_META[stage] || STAGE_META["Seed"];
  const h = meta.height;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label={`${name} — ${stage}`}>
        <ellipse cx="60" cy="108" rx="34" ry="6" fill="#EAF4EC" />
        {stage === "Seed" ? (
          <ellipse cx="60" cy="96" rx="14" ry="9" fill="#8A6848" />
        ) : (
          <>
            <line x1="60" y1="106" x2="60" y2={106 - h * 0.6} stroke="#8A6848" strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy={106 - h * 0.75} r={h * 0.34} fill={meta.color} />
            <circle cx={60 - h * 0.22} cy={106 - h * 0.55} r={h * 0.22} fill="#4F9B61" />
            <circle cx={60 + h * 0.22} cy={106 - h * 0.55} r={h * 0.22} fill="#4F9B61" />
            {h >= 78 && <circle cx="60" cy={106 - h * 0.95} r={h * 0.16} fill="#4F9B61" />}
          </>
        )}
      </svg>
      <p className="text-center text-sm font-semibold text-ink">{name}</p>
      <p className="text-xs text-muted">{meta.label}</p>
    </div>
  );
}
