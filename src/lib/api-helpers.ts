// Shared write logic for API routes: MongoDB when configured, in-memory DEMO store otherwise.
import mongoose from "mongoose";
import { hasDb, connectDB } from "./db";
import { Tree, TreeSpecies, TreeUpdate, TreeAdoption, UserMission, Mission, CommunityForest, ForestMembership, Story, VerificationHistory, User, XPTransaction } from "./models";
import { store, nextId, treePublic, speciesById } from "./store";
import { DEMO_SPECIES } from "./demo";
import { awardXP, notify, canEarnUpdateXp, getXpRules } from "./data";
import { stageForTree } from "./gamification";

export async function resolveSpeciesId(input: string): Promise<{ dbId?: unknown; demoId?: string; name?: string }> {
  if (await hasDb()) {
    await connectDB();
    if (mongoose.Types.ObjectId.isValid(input)) {
      const sp = await TreeSpecies.findById(input).lean();
      if (sp) return { dbId: sp._id, name: sp.name };
    }
    const byName = await TreeSpecies.findOne({ name: input }).lean();
    if (byName) return { dbId: byName._id, name: byName.name };
    const demo = DEMO_SPECIES.find((s) => s.id === input || s.name === input);
    if (demo) { const created = await TreeSpecies.findOneAndUpdate({ name: demo.name }, { $setOnInsert: { ...demo, _id: undefined } }, { upsert: true, new: true }); return { dbId: created._id, name: demo.name }; }
    return {};
  }
  const demo = DEMO_SPECIES.find((s) => s.id === input || s.name === input);
  return demo ? { demoId: demo.id, name: demo.name } : {};
}

export async function createTreeRecord(userId: string, input: Record<string, unknown>) {
  const sp = await resolveSpeciesId(String(input.speciesId || ""));
  if (!sp.dbId && !sp.demoId) return { ok: false as const, error: "Unknown species", status: 400 };
  if (await hasDb()) {
    await connectDB();
    const t = await Tree.create({
      name: String(input.name), species: sp.dbId as mongoose.Types.ObjectId,
      planter: new mongoose.Types.ObjectId(userId), plantingDate: new Date(String(input.plantingDate)),
      division: String(input.division), district: String(input.district),
      upazila: input.upazila ? String(input.upazila) : undefined, location: String(input.location),
      latitude: typeof input.latitude === "number" ? input.latitude : undefined,
      longitude: typeof input.longitude === "number" ? input.longitude : undefined,
      imageUrl: input.imageUrl ? String(input.imageUrl) : undefined,
      description: input.description ? String(input.description) : undefined,
      plantationType: String(input.plantationType || "Personal"),
      visibility: (input.visibility as "public" | "private") || "public",
      verificationStatus: "pending" as const, growthStage: "Seed",
    });
    return { ok: true as const, tree: JSON.parse(JSON.stringify(t)) };
  }
  const id = nextId("t");
  const tree = {
    id, name: String(input.name), speciesId: sp.demoId!, planterId: userId,
    plantingDate: String(input.plantingDate), division: String(input.division), district: String(input.district),
    upazila: String(input.upazila || ""), location: String(input.location),
    latitude: typeof input.latitude === "number" ? input.latitude : undefined,
    longitude: typeof input.longitude === "number" ? input.longitude : undefined,
    description: String(input.description || ""), plantationType: String(input.plantationType || "Personal"),
    verificationStatus: "pending" as const, growthStage: "Seed", healthStatus: "Healthy",
    imageUrl: String(input.imageUrl || ""), careCount: 0, updates: [],
  };
  store.trees.push(tree);
  return { ok: true as const, tree: treePublic(tree) };
}

export async function addTreeUpdateRecord(userId: string, treeId: string, input: { type: string; note?: string; imageUrl?: string; idempotencyKey?: string }) {
  const rules = await getXpRules();
  const key = input.idempotencyKey || `update:${userId}:${treeId}:${input.type}:${Date.now()}`;
  let xp = 0;
  if (canEarnUpdateXp(userId, treeId, input.type)) {
    const r = await awardXP(userId, rules.verifiedCareUpdate, `Care update: ${input.type}`, key);
    xp = r.awarded ? rules.verifiedCareUpdate : 0;
  }
  if (await hasDb()) {
    await connectDB();
    const tree = await Tree.findById(treeId);
    if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
    if (String(tree.planter) !== userId) return { ok: false as const, error: "Only the planter can add updates", status: 403 };
    const u = await TreeUpdate.create({ tree: treeId, user: userId, type: input.type, note: input.note, imageUrl: input.imageUrl, xpAwarded: xp, idempotencyKey: key });
    const count = await TreeUpdate.countDocuments({ tree: treeId });
    const ageDays = Math.max(0, Math.floor((Date.now() - new Date(tree.plantingDate).getTime()) / 86400000));
    tree.growthStage = stageForTree(count, ageDays);
    await tree.save();
    return { ok: true as const, update: JSON.parse(JSON.stringify(u)), xpAwarded: xp };
  }
  const tree = store.trees.find((t) => t.id === treeId);
  if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
  if (tree.planterId !== userId) return { ok: false as const, error: "Only the planter can add updates", status: 403 };
  const update = { id: nextId("up"), type: input.type, note: input.note, imageUrl: input.imageUrl, createdAt: new Date().toISOString(), xpAwarded: xp };
  tree.updates.push(update);
  tree.careCount += 1;
  const ageDays = Math.max(0, Math.floor((Date.now() - new Date(tree.plantingDate).getTime()) / 86400000));
  tree.growthStage = stageForTree(tree.careCount, ageDays);
  return { ok: true as const, update, xpAwarded: xp };
}

export async function createAdoptionRecord(userId: string, treeId: string, message?: string) {
  if (await hasDb()) {
    await connectDB();
    const tree = await Tree.findById(treeId);
    if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
    const dup = await TreeAdoption.findOne({ tree: treeId, status: { $in: ["pending", "approved"] } });
    if (dup) return { ok: false as const, error: "This tree already has an active adoption", status: 409 };
    const a = await TreeAdoption.create({ tree: treeId, adopter: userId, status: "pending", message });
    return { ok: true as const, adoption: JSON.parse(JSON.stringify(a)) };
  }
  const tree = store.trees.find((t) => t.id === treeId);
  if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
  if (store.adoptions.some((a) => a.treeId === treeId && (a.status === "pending" || a.status === "approved"))) {
    return { ok: false as const, error: "This tree already has an active adoption", status: 409 };
  }
  const a = { id: nextId("ad"), treeId, adopterId: userId, status: "pending" as const, message, createdAt: new Date().toISOString() };
  store.adoptions.push(a);
  return { ok: true as const, adoption: a };
}

export async function joinMissionRecord(userId: string, missionId: string) {
  if (await hasDb()) {
    await connectDB();
    const m = await Mission.findById(missionId);
    if (!m) return { ok: false as const, error: "Mission not found", status: 404 };
    const existing = await UserMission.findOne({ user: userId, mission: missionId });
    if (existing) return { ok: false as const, error: "Already joined", status: 409 };
    await UserMission.create({ user: userId, mission: missionId, progress: 0, status: "joined" });
    return { ok: true as const, joined: true };
  }
  if (!DEMO_SPECIES) return { ok: false as const, error: "Mission not found", status: 404 };
  const { DEMO_MISSIONS } = await import("./demo");
  if (!DEMO_MISSIONS.some((m) => m.id === missionId)) return { ok: false as const, error: "Mission not found", status: 404 };
  if (store.missionJoins.some((j) => j.userId === userId && j.missionId === missionId)) return { ok: false as const, error: "Already joined", status: 409 };
  store.missionJoins.push({ userId, missionId, progress: 0, status: "joined" });
  return { ok: true as const, joined: true };
}

export async function createForestRecord(userId: string, input: Record<string, unknown>) {
  if (await hasDb()) {
    await connectDB();
    const f = await CommunityForest.create({
      name: String(input.name), description: input.description ? String(input.description) : undefined,
      coverImage: input.coverImage ? String(input.coverImage) : undefined,
      division: String(input.division), district: String(input.district),
      location: input.location ? String(input.location) : undefined,
      organizer: new mongoose.Types.ObjectId(userId),
      goalTrees: typeof input.goalTrees === "number" ? input.goalTrees : 100, status: "active" as const,
    });
    await ForestMembership.create({ forest: f._id, user: new mongoose.Types.ObjectId(userId), role: "organizer" });
    return { ok: true as const, forest: JSON.parse(JSON.stringify(f)) };
  }
  const id = nextId("f");
  const { DEMO_FORESTS } = await import("./demo");
  const forest = { id, name: String(input.name), description: String(input.description || ""), division: String(input.division), district: String(input.district), location: String(input.location || ""), organizerId: userId, goalTrees: Number(input.goalTrees || 100), plantedTrees: 0, members: 1 };
  DEMO_FORESTS.push(forest as never);
  store.forestMembers.push({ forestId: id, userId, role: "organizer" });
  return { ok: true as const, forest };
}

export async function joinForestRecord(userId: string, forestId: string) {
  if (await hasDb()) {
    await connectDB();
    const f = await CommunityForest.findById(forestId);
    if (!f) return { ok: false as const, error: "Forest not found", status: 404 };
    const existing = await ForestMembership.findOne({ forest: forestId, user: userId });
    if (existing) return { ok: false as const, error: "Already a member", status: 409 };
    await ForestMembership.create({ forest: forestId, user: userId, role: "member" });
    return { ok: true as const, joined: true };
  }
  const { DEMO_FORESTS } = await import("./demo");
  if (!DEMO_FORESTS.some((f) => f.id === forestId)) return { ok: false as const, error: "Forest not found", status: 404 };
  if (store.forestMembers.some((m) => m.forestId === forestId && m.userId === userId)) return { ok: false as const, error: "Already a member", status: 409 };
  store.forestMembers.push({ forestId, userId, role: "member" });
  const f = DEMO_FORESTS.find((x) => x.id === forestId);
  if (f) f.members += 1;
  return { ok: true as const, joined: true };
}

export async function createStoryRecord(userId: string, input: Record<string, unknown>) {
  if (await hasDb()) {
    await connectDB();
    const s = await Story.create({
      title: String(input.title), content: String(input.content),
      coverImage: input.coverImage ? String(input.coverImage) : undefined,
      tree: input.treeId && mongoose.Types.ObjectId.isValid(String(input.treeId)) ? new mongoose.Types.ObjectId(String(input.treeId)) : undefined,
      author: new mongoose.Types.ObjectId(userId),
      visibility: (input.visibility as "public" | "private") || "public", moderationStatus: "pending" as const,
    });
    return { ok: true as const, story: JSON.parse(JSON.stringify(s)) };
  }
  const id = nextId("s");
  const story = { id, title: String(input.title), content: String(input.content), authorId: userId, treeId: String(input.treeId || ""), coverImage: String(input.coverImage || ""), date: new Date().toISOString().slice(0, 10), moderationStatus: "pending" as const };
  store.stories.push(story);
  return { ok: true as const, story };
}

export async function verifyTreeRecord(adminId: string, treeId: string, action: string, reason?: string) {
  const rules = await getXpRules();
  if (await hasDb()) {
    await connectDB();
    const tree = await Tree.findById(treeId);
    if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
    if (action === "approved") {
      tree.verificationStatus = "verified"; tree.verifiedAt = new Date(); tree.verifiedBy = new mongoose.Types.ObjectId(adminId);
      await tree.save();
      await VerificationHistory.create({ tree: treeId, reviewer: adminId, action: "approved", reason });
      await awardXP(String(tree.planter), rules.firstVerifiedTree, "First verified tree", `verify:${treeId}`);
      await notify(String(tree.planter), "Tree verified", `Your tree “${tree.name}” was verified. +${rules.firstVerifiedTree} XP!`, "verification", "/dashboard/trees");
    } else if (action === "rejected") {
      tree.verificationStatus = "rejected"; await tree.save();
      await VerificationHistory.create({ tree: treeId, reviewer: adminId, action: "rejected", reason });
      await notify(String(tree.planter), "Tree verification rejected", `Your tree “${tree.name}” was not verified.${reason ? ` Reason: ${reason}` : ""}`, "verification", "/dashboard/trees");
    } else {
      await VerificationHistory.create({ tree: treeId, reviewer: adminId, action: "evidence_requested", reason });
      await notify(String(tree.planter), "More evidence requested", `An admin asked for more evidence for “${tree.name}”.`, "verification", "/dashboard/trees");
    }
    return { ok: true as const, tree: JSON.parse(JSON.stringify(tree)) };
  }
  const tree = store.trees.find((t) => t.id === treeId);
  if (!tree) return { ok: false as const, error: "Tree not found", status: 404 };
  if (action === "approved") {
    tree.verificationStatus = "verified";
    store.verifications.push({ id: nextId("v"), treeId, reviewerId: adminId, action: "approved", reason, createdAt: new Date().toISOString() });
    await awardXP(tree.planterId, rules.firstVerifiedTree, "First verified tree", `verify:${treeId}`);
    await notify(tree.planterId, "Tree verified", `Your tree “${tree.name}” was verified. +${rules.firstVerifiedTree} XP!`, "verification", "/dashboard/trees");
  } else if (action === "rejected") {
    tree.verificationStatus = "rejected";
    store.verifications.push({ id: nextId("v"), treeId, reviewerId: adminId, action: "rejected", reason, createdAt: new Date().toISOString() });
    await notify(tree.planterId, "Tree verification rejected", `Your tree “${tree.name}” was not verified.${reason ? ` Reason: ${reason}` : ""}`, "verification", "/dashboard/trees");
  } else {
    store.verifications.push({ id: nextId("v"), treeId, reviewerId: adminId, action: "evidence_requested", reason, createdAt: new Date().toISOString() });
    await notify(tree.planterId, "More evidence requested", `An admin asked for more evidence for “${tree.name}”.`, "verification", "/dashboard/trees");
  }
  return { ok: true as const, tree: treePublic(tree) };
}

export async function reviewAdoptionRecord(adminId: string, adoptionId: string, status: "approved" | "rejected", reviewNote?: string) {
  if (await hasDb()) {
    await connectDB();
    const a = await TreeAdoption.findById(adoptionId).populate("tree", "name");
    if (!a) return { ok: false as const, error: "Adoption not found", status: 404 };
    a.status = status; a.reviewedBy = new mongoose.Types.ObjectId(adminId); a.reviewNote = reviewNote;
    await a.save();
    await notify(String(a.adopter), status === "approved" ? "Adoption approved" : "Adoption rejected", `Your adoption request for “${(a.tree as { name?: string })?.name || "a tree"}” was ${status}.`, "adoption", "/dashboard/trees");
    return { ok: true as const, adoption: JSON.parse(JSON.stringify(a)) };
  }
  const a = store.adoptions.find((x) => x.id === adoptionId);
  if (!a) return { ok: false as const, error: "Adoption not found", status: 404 };
  a.status = status; a.reviewNote = reviewNote;
  const tree = store.trees.find((t) => t.id === a.treeId);
  await notify(a.adopterId, status === "approved" ? "Adoption approved" : "Adoption rejected", `Your adoption request for “${tree?.name || "a tree"}” was ${status}.`, "adoption", "/dashboard/trees");
  return { ok: true as const, adoption: a };
}
