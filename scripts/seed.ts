/**
 * Seed Ami Gach with realistic DEMO data (Bangladeshi species, demo users, trees, missions, forests, stories).
 * Usage:  MONGODB_URI="mongodb+srv://..." npm run seed
 * Demo users all use password "demo1234". Demo data is flagged isDemo: true and must never be
 * presented as verified real-world impact.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User, TreeSpecies, Tree, Mission, CommunityForest, ForestMembership, Story, Achievement } from "../src/lib/models";
import { DEMO_USERS, DEMO_SPECIES, DEMO_TREES, DEMO_MISSIONS, DEMO_FORESTS, DEMO_STORIES, DEMO_ACHIEVEMENTS, DEMO_PASSWORD_HASH } from "../src/lib/demo";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.error("MONGODB_URI is required to seed."); process.exit(1); }
  await mongoose.connect(uri);
  console.log("Connected. Clearing demo collections…");
  await Promise.all([User.deleteMany({ isDemo: true }), TreeSpecies.deleteMany({}), Tree.deleteMany({ isDemo: true }), Mission.deleteMany({ isDemo: true }), CommunityForest.deleteMany({ isDemo: true }), ForestMembership.deleteMany({}), Story.deleteMany({ isDemo: true }), Achievement.deleteMany({})]);

  const users = new Map<string, mongoose.Types.ObjectId>();
  for (const u of DEMO_USERS) {
    const doc = await User.create({ name: u.name, email: u.email, passwordHash: DEMO_PASSWORD_HASH, role: u.role, xp: u.xp, streak: u.streak, isDemo: true });
    users.set(u.id, doc._id);
  }
  const species = new Map<string, mongoose.Types.ObjectId>();
  for (const s of DEMO_SPECIES) {
    const doc = await TreeSpecies.create({ ...s, isDemo: true });
    species.set(s.id, doc._id);
  }
  for (const a of DEMO_ACHIEVEMENTS) await Achievement.create(a);
  for (const m of DEMO_MISSIONS) await Mission.create({ ...m, startDate: new Date("2026-01-01"), endDate: new Date(m.endDate), isDemo: true });
  const forests = new Map<string, mongoose.Types.ObjectId>();
  for (const f of DEMO_FORESTS) {
    const doc = await CommunityForest.create({ name: f.name, description: f.description, division: f.division, district: f.district, location: f.location, organizer: users.get(f.organizerId), goalTrees: f.goalTrees, status: "active", isDemo: true });
    forests.set(f.id, doc._id);
    await ForestMembership.create({ forest: doc._id, user: users.get(f.organizerId), role: "organizer" });
  }
  for (const t of DEMO_TREES) {
    await Tree.create({
      name: t.name, species: species.get(t.speciesId), planter: users.get(t.planterId),
      plantingDate: new Date(t.plantingDate), division: t.division, district: t.district, upazila: t.upazila,
      location: t.location, latitude: t.latitude, longitude: t.longitude, imageUrl: t.imageUrl,
      description: t.description, plantationType: t.plantationType, visibility: "public",
      verificationStatus: t.verificationStatus, growthStage: t.growthStage, healthStatus: t.healthStatus, isDemo: true,
    });
  }
  for (const s of DEMO_STORIES) {
    await Story.create({ title: s.title, content: s.content, coverImage: s.coverImage, author: users.get(s.authorId), visibility: "public", moderationStatus: "approved", isDemo: true });
  }
  console.log(`Seeded ${DEMO_USERS.length} demo users, ${DEMO_SPECIES.length} species, ${DEMO_TREES.length} trees, ${DEMO_MISSIONS.length} missions, ${DEMO_FORESTS.length} forests, ${DEMO_STORIES.length} stories.`);
  console.log("Demo logins (password demo1234): rahima@amigach.demo, tanvir@amigach.demo, admin@amigach.demo (admin)");
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
