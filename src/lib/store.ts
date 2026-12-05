// In-memory fallback store used when MONGODB_URI is not configured (demo mode).
// All data here is DEMO data. When a live DB is connected, the data layer uses MongoDB instead.
import { DEMO_USERS, DEMO_TREES, DEMO_MISSIONS, DEMO_FORESTS, DEMO_STORIES, DEMO_ACHIEVEMENTS, DEMO_PASSWORD_HASH, DEMO_SPECIES, type DemoUser, type DemoTree } from "./demo";

export interface StoredUser extends DemoUser { passwordHash: string; suspended: boolean; }
export interface StoredTree extends DemoTree { updates: { id: string; type: string; note?: string; imageUrl?: string; createdAt: string; xpAwarded: number }[]; }
export interface StoredAdoption { id: string; treeId: string; adopterId: string; status: "pending" | "approved" | "rejected" | "cancelled"; message?: string; reviewNote?: string; createdAt: string; }
export interface StoredNotification { id: string; userId: string; title: string; message: string; type: string; read: boolean; link?: string; createdAt: string; }
export interface StoredMissionJoin { userId: string; missionId: string; progress: number; status: "joined" | "completed"; }
export interface StoredForestMember { forestId: string; userId: string; role: string; }
export interface StoredStory { id: string; title: string; content: string; authorId: string; treeId?: string; coverImage: string; date: string; moderationStatus: "pending" | "approved" | "rejected"; }
export interface StoredXP { userId: string; amount: number; reason: string; key: string; createdAt: string; }
export interface StoredContact { id: string; name: string; email: string; subject?: string; message: string; createdAt: string; }
export interface StoredVerification { id: string; treeId: string; reviewerId: string; action: string; reason?: string; createdAt: string; }

let counter = 1000;
export function nextId(prefix: string) { return `${prefix}${++counter}`; }

class Store {
  users: StoredUser[] = DEMO_USERS.map((u) => ({ ...u, passwordHash: DEMO_PASSWORD_HASH, suspended: false }));
  trees: StoredTree[] = DEMO_TREES.map((t) => ({ ...t, updates: [] }));
  adoptions: StoredAdoption[] = [];
  notifications: StoredNotification[] = [
    { id: "n1", userId: "u1", title: "Tree verified", message: "Your Mango tree was verified by an admin.", type: "verification", read: false, link: "/dashboard/trees", createdAt: new Date().toISOString() },
  ];
  missionJoins: StoredMissionJoin[] = [{ userId: "u1", missionId: "m1", progress: 100, status: "completed" }];
  forestMembers: StoredForestMember[] = [
    { forestId: "f1", userId: "u1", role: "organizer" }, { forestId: "f2", userId: "u2", role: "organizer" }, { forestId: "f3", userId: "u3", role: "organizer" },
  ];
  stories: StoredStory[] = DEMO_STORIES.map((s) => ({ ...s, moderationStatus: "approved" as const }));
  xpLedger: StoredXP[] = [];
  contacts: StoredContact[] = [];
  verifications: StoredVerification[] = [];
  userAchievements: { userId: string; slug: string; earnedAt: string }[] = [
    { userId: "u1", slug: "first-tree", earnedAt: "2026-06-06" }, { userId: "u1", slug: "green-beginner", earnedAt: "2026-06-06" },
    { userId: "u2", slug: "first-tree", earnedAt: "2026-03-13" }, { userId: "u2", slug: "ten-trees", earnedAt: "2026-08-02" },
  ];
  achievements = DEMO_ACHIEVEMENTS;
}
const globalStore = global as unknown as { __amiStore?: Store };
export const store: Store = globalStore.__amiStore || (globalStore.__amiStore = new Store());

export function userPublic(u: StoredUser) {
  return { id: u.id, name: u.name, email: u.email, role: u.role, xp: u.xp, streak: u.streak, division: u.division, district: u.district };
}
export function speciesById(id: string) {
  return DEMO_SPECIES.find((s) => s.id === id);
}
export function treePublic(t: StoredTree) {
  const sp = speciesById(t.speciesId);
  const planter = store.users.find((u) => u.id === t.planterId);
  return { ...t, species: sp ? { id: sp.id, name: sp.name, banglaName: sp.banglaName, scientificName: sp.scientificName } : null, planter: planter ? { id: planter.id, name: planter.name } : null };
}
