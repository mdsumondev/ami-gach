// XP rules — defaults; admins can override via PlatformSetting (key: xpRules).
export const DEFAULT_XP_RULES = {
  firstVerifiedTree: 100,
  verifiedCareUpdate: 10,
  survivalMilestone: 50,
  missionComplete: 30,
  communityContribution: 20,
} as const;

export const LEVELS = [
  { level: 1, name: "Seed Starter", minXp: 0 },
  { level: 2, name: "Green Beginner", minXp: 100 },
  { level: 3, name: "Nature Friend", minXp: 300 },
  { level: 4, name: "Tree Guardian", minXp: 700 },
  { level: 5, name: "Forest Builder", minXp: 1500 },
  { level: 6, name: "Earth Protector", minXp: 3000 },
] as const;

export function levelForXp(xp: number) {
  let current: (typeof LEVELS)[number] = LEVELS[0];
  for (const l of LEVELS) if (xp >= l.minXp) current = l;
  const next = LEVELS.find((l) => l.minXp > xp);
  const prevMin = current.minXp;
  const nextMin = next ? next.minXp : current.minXp + 1000;
  const progress = next ? Math.min(100, Math.round(((xp - prevMin) / (nextMin - prevMin)) * 100)) : 100;
  return { ...current, next, progress, xpToNext: next ? nextMin - xp : 0 };
}

export const GROWTH_STAGES = ["Seed", "Sprout", "Young Tree", "Growing Tree", "Mature Tree"] as const;
export type GrowthStage = (typeof GROWTH_STAGES)[number];

/** Growth stage from verified care activity count + age in days. */
export function stageForTree(careCount: number, ageDays: number): GrowthStage {
  const score = careCount * 2 + Math.floor(ageDays / 30);
  if (score >= 24) return "Mature Tree";
  if (score >= 14) return "Growing Tree";
  if (score >= 7) return "Young Tree";
  if (score >= 2) return "Sprout";
  return "Seed";
}
