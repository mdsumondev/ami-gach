// Server-side data layer. Uses MongoDB when MONGODB_URI is set, otherwise the in-memory DEMO store.
// Pages call these functions directly (no localhost fetch), so builds and demo mode both work.
import { hasDb, connectDB } from "./db";
import { User, Tree, TreeSpecies, Mission, UserMission, CommunityForest, ForestMembership, Story, TreeUpdate, TreeAdoption, XPTransaction, UserAchievement, Achievement, Notification, VerificationHistory, PlatformSetting, ContactMessage } from "./models";
import { store, treePublic, nextId, userPublic } from "./store";
import { DEMO_SPECIES, DEMO_MISSIONS, DEMO_FORESTS, DEMO_STORIES, DEMO_ACHIEVEMENTS, DEMO_USERS } from "./demo";
import { DEFAULT_XP_RULES, levelForXp, stageForTree } from "./gamification";

export interface TreeFilters { search?: string; species?: string; division?: string; district?: string; upazila?: string; verification?: string; stage?: string; sort?: string; page?: number; limit?: number; planterId?: string; }

function clean(doc: unknown) { return JSON.parse(JSON.stringify(doc)); }
function pageSlice<T>(arr: T[], page: number, limit: number) {
  const p = Math.max(1, page || 1), l = Math.min(50, Math.max(1, limit || 12));
  return { items: arr.slice((p - 1) * l, p * l), total: arr.length, page: p, pages: Math.ceil(arr.length / l) || 1 };
}

export async function getStats() {
  if (await hasDb()) {
    await connectDB();
    const [total, verified, users, forests] = await Promise.all([
      Tree.countDocuments(), Tree.countDocuments({ verificationStatus: "verified" }),
      User.countDocuments({ role: "user" }), CommunityForest.countDocuments(),
    ]);
    const xpAgg = await User.aggregate([{ $group: { _id: null, total: { $sum: "$xp" } } }]);
    return { totalTrees: total, verifiedTrees: verified, activePlanters: users, communityForests: forests, totalXp: xpAgg[0]?.total || 0, co2KgPerYear: verified * 21 };
  }
  const verified = store.trees.filter((t) => t.verificationStatus === "verified").length;
  return { totalTrees: store.trees.length, verifiedTrees: verified, activePlanters: new Set(store.trees.map((t) => t.planterId)).size, communityForests: DEMO_FORESTS.length, totalXp: store.users.reduce((a, u) => a + u.xp, 0), co2KgPerYear: verified * 21 };
}

export async function listSpecies() {
  if (await hasDb()) { await connectDB(); return clean(await TreeSpecies.find().sort({ name: 1 }).lean()); }
  return DEMO_SPECIES;
}

export async function listTrees(f: TreeFilters = {}) {
  const { page = 1, limit = 12, sort = "newest" } = f;
  if (await hasDb()) {
    await connectDB();
    const q: Record<string, unknown> = {};
    if (f.verification) q.verificationStatus = f.verification;
    if (f.division) q.division = f.division;
    if (f.district) q.district = f.district;
    if (f.upazila) q.upazila = f.upazila;
    if (f.stage) q.growthStage = f.stage;
    if (f.planterId) q.planter = f.planterId;
    if (f.species) { const sp = await TreeSpecies.findOne({ name: f.species }); if (sp) q.species = sp._id; }
    if (f.search) q.name = { $regex: f.search, $options: "i" };
    const sortMap: Record<string, Record<string, 1 | -1>> = { newest: { createdAt: -1 }, oldest: { createdAt: 1 }, name: { name: 1 } };
    const total = await Tree.countDocuments(q);
    const docs = await Tree.find(q).sort(sortMap[sort] || sortMap.newest).skip((page - 1) * limit).limit(limit).populate("species", "name banglaName").populate("planter", "name").lean();
    return { items: clean(docs), total, page, pages: Math.ceil(total / limit) || 1 };
  }
  let arr = store.trees.map(treePublic);
  if (f.search) arr = arr.filter((t) => t.name.toLowerCase().includes(f.search!.toLowerCase()) || (t.description || "").toLowerCase().includes(f.search!.toLowerCase()));
  if (f.species) arr = arr.filter((t) => t.species?.name === f.species);
  if (f.division) arr = arr.filter((t) => t.division === f.division);
  if (f.district) arr = arr.filter((t) => t.district === f.district);
  if (f.upazila) arr = arr.filter((t) => t.upazila === f.upazila);
  if (f.verification) arr = arr.filter((t) => t.verificationStatus === f.verification);
  if (f.stage) arr = arr.filter((t) => t.growthStage === f.stage);
  if (f.planterId) arr = arr.filter((t) => t.planterId === f.planterId);
  if (sort === "name") arr.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "oldest") arr.sort((a, b) => a.plantingDate.localeCompare(b.plantingDate));
  else arr.sort((a, b) => b.plantingDate.localeCompare(a.plantingDate));
  const r = pageSlice(arr, page, limit);
  return { items: r.items, total: r.total, page: r.page, pages: r.pages };
}

export async function getTreeById(id: string) {
  if (await hasDb()) {
    await connectDB();
    const t = await Tree.findById(id).populate("species").populate("planter", "name email").lean();
    if (!t) return null;
    const updates = await TreeUpdate.find({ tree: id }).sort({ createdAt: -1 }).limit(20).lean();
    return { ...clean(t), updates: clean(updates) };
  }
  const t = store.trees.find((x) => x.id === id);
  if (!t) return null;
  return { ...treePublic(t), updates: t.updates };
}

export async function listMissions() {
  if (await hasDb()) { await connectDB(); return clean(await Mission.find().sort({ createdAt: -1 }).lean()); }
  return DEMO_MISSIONS;
}
export async function listMyMissions(userId: string) {
  if (await hasDb()) { await connectDB(); return clean(await UserMission.find({ user: userId }).populate("mission").lean()); }
  return store.missionJoins.filter((j) => j.userId === userId).map((j) => ({ ...j, mission: DEMO_MISSIONS.find((m) => m.id === j.missionId) }));
}
export async function listForests() {
  if (await hasDb()) {
    await connectDB();
    const forests = await CommunityForest.find().populate("organizer", "name").lean();
    const out = [];
    for (const fo of forests) {
      const members = await ForestMembership.countDocuments({ forest: fo._id });
      const trees = await Tree.countDocuments({ division: fo.division, verificationStatus: "verified" });
      out.push({ ...clean(fo), members, plantedTrees: trees });
    }
    return out;
  }
  return DEMO_FORESTS.map((fo) => ({ ...fo, organizer: { name: DEMO_USERS.find((u) => u.id === fo.organizerId)?.name || "Community" } }));
}
export async function getForest(id: string) {
  if (await hasDb()) {
    await connectDB();
    const fo = await CommunityForest.findById(id).populate("organizer", "name").lean();
    if (!fo) return null;
    const members = await ForestMembership.find({ forest: id }).populate("user", "name").lean();
    return { ...clean(fo), members: clean(members) };
  }
  const fo = DEMO_FORESTS.find((x) => x.id === id);
  if (!fo) return null;
  return { ...fo, organizer: { name: DEMO_USERS.find((u) => u.id === fo.organizerId)?.name }, members: store.forestMembers.filter((m) => m.forestId === id).map((m) => ({ user: { name: store.users.find((u) => u.id === m.userId)?.name } })) };
}
export async function listStories() {
  if (await hasDb()) { await connectDB(); return clean(await Story.find({ moderationStatus: "approved", visibility: "public" }).populate("author", "name").sort({ createdAt: -1 }).lean()); }
  return store.stories.filter((s) => s.moderationStatus === "approved").map((s) => ({ ...s, author: { name: store.users.find((u) => u.id === s.authorId)?.name || "Community" } }));
}
// Admin moderation queue: pending + approved + rejected stories (DB or demo store).
export async function listStoriesAdmin() {
  if (await hasDb()) { await connectDB(); return clean(await Story.find({}).populate("author", "name").sort({ createdAt: -1 }).lean()); }
  return store.stories.map((s) => ({ ...s, author: { name: store.users.find((u) => u.id === s.authorId)?.name || "Community" } }));
}
export async function getLeaderboard(limit = 20) {
  if (await hasDb()) {
    await connectDB();
    const users = await User.find({ role: "user", suspended: false }).sort({ xp: -1 }).limit(limit).lean();
    const out = [];
    for (const u of users) {
      const verified = await Tree.countDocuments({ planter: u._id, verificationStatus: "verified" });
      out.push({ id: String(u._id), name: u.name, xp: u.xp, verifiedTrees: verified, level: levelForXp(u.xp).name });
    }
    return out;
  }
  return [...store.users].filter((u) => u.role === "user").sort((a, b) => b.xp - a.xp).slice(0, limit).map((u) => ({
    id: u.id, name: u.name, xp: u.xp,
    verifiedTrees: store.trees.filter((t) => t.planterId === u.id && t.verificationStatus === "verified").length,
    level: levelForXp(u.xp).name,
  }));
}

export async function getDashboard(userId: string) {
  const trees = await listTrees({ planterId: userId, limit: 50, page: 1 });
  const myTrees = trees.items as Array<Record<string, unknown>>;
  const verified = myTrees.filter((t) => t.verificationStatus === "verified").length;
  const adopted = await listMyAdoptions(userId);
  const missions = await listMissions();
  const achievements = await getUserAchievements(userId);
  const notifs = await getNotifications(userId);
  return {
    totalTrees: myTrees.length, verifiedTrees: verified, adoptedTrees: adopted.filter((a: { status: string }) => a.status === "approved").length,
    missions: missions.filter((m: { status: string }) => m.status === "active").slice(0, 3),
    achievements, unreadNotifications: notifs.filter((n: { read: boolean }) => !n.read).length,
    recentTrees: myTrees.slice(0, 4),
  };
}

export async function listMyAdoptions(userId: string) {
  if (await hasDb()) { await connectDB(); return clean(await TreeAdoption.find({ adopter: userId }).populate("tree", "name imageUrl").sort({ createdAt: -1 }).lean()); }
  return store.adoptions.filter((a) => a.adopterId === userId).map((a) => ({ ...a, tree: store.trees.find((t) => t.id === a.treeId) }));
}
export async function listAdoptionsAdmin() {
  if (await hasDb()) { await connectDB(); return clean(await TreeAdoption.find().populate("tree", "name").populate("adopter", "name email").sort({ createdAt: -1 }).lean()); }
  return store.adoptions.map((a) => ({ ...a, tree: store.trees.find((t) => t.id === a.treeId), adopter: store.users.find((u) => u.id === a.adopterId) }));
}
export async function getNotifications(userId: string) {
  if (await hasDb()) { await connectDB(); return clean(await Notification.find({ user: userId }).sort({ createdAt: -1 }).limit(30).lean()); }
  return store.notifications.filter((n) => n.userId === userId);
}
export async function notify(userId: string, title: string, message: string, type = "info", link?: string) {
  if (await hasDb()) { await connectDB(); await Notification.create({ user: userId, title, message, type, link }); return; }
  store.notifications.unshift({ id: nextId("n"), userId, title, message, type, read: false, link, createdAt: new Date().toISOString() });
}
export async function getUserAchievements(userId: string) {
  if (await hasDb()) {
    await connectDB();
    const earned = await UserAchievement.find({ user: userId }).populate("achievement").lean();
    return { earned: clean(earned), all: clean(await Achievement.find().lean()) };
  }
  const earned = store.userAchievements.filter((a) => a.userId === userId).map((a) => ({ achievement: DEMO_ACHIEVEMENTS.find((x) => x.slug === a.slug), earnedAt: a.earnedAt }));
  return { earned, all: DEMO_ACHIEVEMENTS };
}
export async function getGarden(userId: string) {
  const trees = await listTrees({ planterId: userId, limit: 50, page: 1 });
  // In live-DB mode Tree documents carry no careCount, so count verified care
  // updates per tree — the stage rule is care activity + age, never page visits.
  let careCounts: Record<string, number> = {};
  if (await hasDb()) {
    await connectDB();
    const ids = (trees.items as Array<Record<string, unknown>>).map((t) => t._id);
    const counts = await TreeUpdate.aggregate([
      { $match: { tree: { $in: ids } } },
      { $group: { _id: "$tree", count: { $sum: 1 } } },
    ]);
    for (const c of counts as Array<{ _id: unknown; count: number }>) careCounts[String(c._id)] = c.count;
  }
  const virtual = (trees.items as Array<Record<string, unknown>>).map((t) => {
    const planted = new Date(String(t.plantingDate));
    const ageDays = Math.max(0, Math.floor((Date.now() - planted.getTime()) / 86400000));
    const careCount = Number((t as { careCount?: number }).careCount ?? careCounts[String(t._id || t.id)] ?? 0);
    return { id: String(t._id || t.id), name: t.name, species: t.species, stage: stageForTree(careCount, ageDays), health: t.healthStatus, plantedAt: t.plantingDate, imageUrl: t.imageUrl, xpContributed: (t.verificationStatus === "verified" ? DEFAULT_XP_RULES.firstVerifiedTree : 0) };
  });
  return { name: "My Garden", trees: virtual };
}

// Anti-abuse: at most one XP-generating update of the same type per tree per 6 hours.
const xpCooldown = new Map<string, number>();
export function canEarnUpdateXp(userId: string, treeId: string, type: string): boolean {
  const key = `${userId}:${treeId}:${type}`;
  const last = xpCooldown.get(key) || 0;
  if (Date.now() - last < 6 * 60 * 60 * 1000) return false;
  xpCooldown.set(key, Date.now());
  return true;
}

export async function awardXP(userId: string, amount: number, reason: string, key: string) {
  if (await hasDb()) {
    await connectDB();
    try { await XPTransaction.create({ user: userId, amount, reason, idempotencyKey: key }); }
    catch { return { awarded: false }; }
    await User.findByIdAndUpdate(userId, { $inc: { xp: amount } });
    await checkAchievements(userId);
    return { awarded: true };
  }
  if (store.xpLedger.some((x) => x.key === key)) return { awarded: false };
  store.xpLedger.push({ userId, amount, reason, key, createdAt: new Date().toISOString() });
  const u = store.users.find((x) => x.id === userId);
  if (u) u.xp += amount;
  await checkAchievements(userId);
  return { awarded: true };
}

export async function checkAchievements(userId: string) {
  const grant = async (slug: string) => {
    if (await hasDb()) {
      await connectDB();
      const ach = await Achievement.findOne({ slug });
      if (!ach) return;
      const exists = await UserAchievement.findOne({ user: userId, achievement: ach._id });
      if (!exists) { await UserAchievement.create({ user: userId, achievement: ach._id, earnedAt: new Date() }); await notify(userId, "Achievement unlocked", `You earned the ${ach.name} badge!`, "achievement", "/dashboard/achievements"); }
      return;
    }
    if (!store.userAchievements.some((a) => a.userId === userId && a.slug === slug)) {
      store.userAchievements.push({ userId, slug, earnedAt: new Date().toISOString() });
      const ach = DEMO_ACHIEVEMENTS.find((a) => a.slug === slug);
      if (ach) await notify(userId, "Achievement unlocked", `You earned the ${ach.name} badge!`, "achievement", "/dashboard/achievements");
    }
  };
  const trees = await listTrees({ planterId: userId, limit: 50, page: 1 });
  const verified = (trees.items as Array<Record<string, unknown>>).filter((t) => t.verificationStatus === "verified").length;
  const xp = (await (async () => {
    if (await hasDb()) { await connectDB(); const u = await User.findById(userId).lean(); return u?.xp || 0; }
    return store.users.find((u) => u.id === userId)?.xp || 0;
  })());
  if (verified >= 1) await grant("first-tree");
  if (xp >= 100) await grant("green-beginner");
  if (verified >= 10) await grant("ten-trees");
  const member = await (async () => {
    if (await hasDb()) { await connectDB(); return (await ForestMembership.countDocuments({ user: userId })) > 0; }
    return store.forestMembers.some((m) => m.userId === userId);
  })();
  if (member) await grant("community-helper");
}

export async function adminAnalytics() {
  const stats = await getStats();
  if (await hasDb()) {
    await connectDB();
    const [pending, rejected, adoptions, reports] = await Promise.all([
      Tree.countDocuments({ verificationStatus: "pending" }), Tree.countDocuments({ verificationStatus: "rejected" }),
      TreeAdoption.countDocuments(), 0,
    ]);
    const monthly = await Tree.aggregate([{ $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } }, { $sort: { _id: 1 } }]);
    return { ...stats, pendingTrees: pending, rejectedTrees: rejected, adoptionRequests: adoptions, openReports: reports, monthlyPlanting: monthly };
  }
  return {
    ...stats,
    pendingTrees: store.trees.filter((t) => t.verificationStatus === "pending").length,
    rejectedTrees: store.trees.filter((t) => t.verificationStatus === "rejected").length,
    adoptionRequests: store.adoptions.length, openReports: 0,
    monthlyPlanting: [{ _id: 6, count: 3 }, { _id: 7, count: 2 }, { _id: 8, count: 2 }, { _id: 9, count: 1 }],
  };
}
export async function listAllUsers() {
  if (await hasDb()) { await connectDB(); return clean(await User.find().sort({ createdAt: -1 }).select("-passwordHash").lean()); }
  return store.users.map((u) => ({ ...userPublic(u), suspended: u.suspended }));
}
export async function listPendingTrees() {
  const r = await listTrees({ verification: "pending", limit: 50, page: 1 });
  return r.items;
}
export async function getXpRules() {
  if (await hasDb()) { await connectDB(); const s = await PlatformSetting.findOne({ key: "xpRules" }).lean(); return { ...DEFAULT_XP_RULES, ...(s?.value as object || {}) }; }
  return DEFAULT_XP_RULES;
}
export async function listContactMessages() {
  if (await hasDb()) { await connectDB(); return clean(await ContactMessage.find().sort({ createdAt: -1 }).limit(50).lean()); }
  return store.contacts;
}
export async function listVerificationHistory(treeId?: string) {
  if (await hasDb()) { await connectDB(); const q = treeId ? { tree: treeId } : {}; return clean(await VerificationHistory.find(q).populate("reviewer", "name").sort({ createdAt: -1 }).limit(50).lean()); }
  return store.verifications.filter((v) => !treeId || v.treeId === treeId);
}
