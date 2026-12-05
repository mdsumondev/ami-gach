import mongoose, { Schema, model, models, type Document, type Types } from "mongoose";

const oid = Schema.Types.ObjectId;
const timestamps = { timestamps: true };

export type Role = "user" | "moderator" | "admin";

export interface IUser extends Document {
  name: string; email: string; passwordHash: string; role: Role;
  xp: number; streak: number; avatarUrl?: string; isDemo: boolean; suspended: boolean;
  lastActiveAt?: Date;
}
const UserSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["user", "moderator", "admin"], default: "user", index: true },
  xp: { type: Number, default: 0, index: true },
  streak: { type: Number, default: 0 },
  avatarUrl: String,
  isDemo: { type: Boolean, default: false },
  suspended: { type: Boolean, default: false },
  lastActiveAt: Date,
}, timestamps);

export interface IUserProfile extends Document {
  user: Types.ObjectId; bio?: string; division?: string; district?: string; upazila?: string;
  phone?: string; website?: string;
}
const UserProfileSchema = new Schema<IUserProfile>({
  user: { type: oid, ref: "User", required: true, unique: true },
  bio: { type: String, maxlength: 500 }, division: String, district: String, upazila: String,
  phone: String, website: String,
}, timestamps);

export interface ITreeSpecies extends Document {
  name: string; scientificName?: string; banglaName?: string; description?: string;
  imageUrl?: string; native: boolean; co2PerYearKg: number; isDemo: boolean;
}
const TreeSpeciesSchema = new Schema<ITreeSpecies>({
  name: { type: String, required: true, unique: true },
  scientificName: String, banglaName: String, description: String, imageUrl: String,
  native: { type: Boolean, default: true }, co2PerYearKg: { type: Number, default: 21 },
  isDemo: { type: Boolean, default: false },
}, timestamps);

export type VerificationStatus = "pending" | "verified" | "rejected";
export interface ITree extends Document {
  name: string; species: Types.ObjectId; planter: Types.ObjectId; plantingDate: Date;
  division: string; district: string; upazila?: string; location: string;
  latitude?: number; longitude?: number; imageUrl?: string; description?: string;
  plantationType: string; visibility: "public" | "private";
  verificationStatus: VerificationStatus; growthStage: string; healthStatus: string;
  isDemo: boolean; verifiedAt?: Date; verifiedBy?: Types.ObjectId;
}
const TreeSchema = new Schema<ITree>({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  species: { type: oid, ref: "TreeSpecies", required: true, index: true },
  planter: { type: oid, ref: "User", required: true, index: true },
  plantingDate: { type: Date, required: true },
  division: { type: String, required: true, index: true },
  district: { type: String, required: true, index: true },
  upazila: String, location: { type: String, required: true },
  latitude: { type: Number, min: -90, max: 90 }, longitude: { type: Number, min: -180, max: 180 },
  imageUrl: String, description: { type: String, maxlength: 2000 },
  plantationType: { type: String, default: "Personal" },
  visibility: { type: String, enum: ["public", "private"], default: "public" },
  verificationStatus: { type: String, enum: ["pending", "verified", "rejected"], default: "pending", index: true },
  growthStage: { type: String, default: "Seed" }, healthStatus: { type: String, default: "Healthy" },
  isDemo: { type: Boolean, default: false },
  verifiedAt: Date, verifiedBy: { type: oid, ref: "User" },
}, timestamps);
TreeSchema.index({ division: 1, district: 1, verificationStatus: 1 });
TreeSchema.index({ planter: 1, createdAt: -1 });

export interface ITreeUpdate extends Document {
  tree: Types.ObjectId; user: Types.ObjectId; type: string; note?: string;
  imageUrl?: string; xpAwarded: number; idempotencyKey?: string;
}
const TreeUpdateSchema = new Schema<ITreeUpdate>({
  tree: { type: oid, ref: "Tree", required: true, index: true },
  user: { type: oid, ref: "User", required: true },
  type: { type: String, enum: ["watering", "fertilizer", "health", "photo", "survival", "note"], required: true },
  note: { type: String, maxlength: 1000 }, imageUrl: String, xpAwarded: { type: Number, default: 0 },
  idempotencyKey: { type: String, index: true },
}, timestamps);

export type AdoptionStatus = "pending" | "approved" | "rejected" | "cancelled";
export interface ITreeAdoption extends Document {
  tree: Types.ObjectId; adopter: Types.ObjectId; status: AdoptionStatus;
  message?: string; reviewedBy?: Types.ObjectId; reviewNote?: string;
}
const TreeAdoptionSchema = new Schema<ITreeAdoption>({
  tree: { type: oid, ref: "Tree", required: true, index: true },
  adopter: { type: oid, ref: "User", required: true, index: true },
  status: { type: String, enum: ["pending", "approved", "rejected", "cancelled"], default: "pending", index: true },
  message: { type: String, maxlength: 1000 },
  reviewedBy: { type: oid, ref: "User" }, reviewNote: String,
}, timestamps);
TreeAdoptionSchema.index({ tree: 1, status: 1 });

export interface IVirtualGarden extends Document { user: Types.ObjectId; name: string; totalXp: number; }
const VirtualGardenSchema = new Schema<IVirtualGarden>({
  user: { type: oid, ref: "User", required: true, unique: true }, name: { type: String, default: "My Garden" }, totalXp: { type: Number, default: 0 },
}, timestamps);

export interface IVirtualTree extends Document {
  garden: Types.ObjectId; species: Types.ObjectId; realTree?: Types.ObjectId;
  stage: string; health: string; xpContributed: number; careCount: number;
}
const VirtualTreeSchema = new Schema<IVirtualTree>({
  garden: { type: oid, ref: "VirtualGarden", required: true, index: true },
  species: { type: oid, ref: "TreeSpecies", required: true },
  realTree: { type: oid, ref: "Tree" },
  stage: { type: String, default: "Seed" }, health: { type: String, default: "Healthy" },
  xpContributed: { type: Number, default: 0 }, careCount: { type: Number, default: 0 },
}, timestamps);

export interface IXPTransaction extends Document {
  user: Types.ObjectId; amount: number; reason: string;
  idempotencyKey: string; relatedId?: string; relatedType?: string;
}
const XPTransactionSchema = new Schema<IXPTransaction>({
  user: { type: oid, ref: "User", required: true, index: true },
  amount: { type: Number, required: true }, reason: { type: String, required: true },
  idempotencyKey: { type: String, required: true, unique: true },
  relatedId: String, relatedType: String,
}, timestamps);

export interface IAchievement extends Document {
  slug: string; name: string; description: string; icon: string; xpReward: number; requirement: string;
}
const AchievementSchema = new Schema<IAchievement>({
  slug: { type: String, required: true, unique: true }, name: { type: String, required: true },
  description: String, icon: { type: String, default: "Award" }, xpReward: { type: Number, default: 20 },
  requirement: String,
}, timestamps);

export interface IUserAchievement extends Document { user: Types.ObjectId; achievement: Types.ObjectId; earnedAt: Date; }
const UserAchievementSchema = new Schema<IUserAchievement>({
  user: { type: oid, ref: "User", required: true }, achievement: { type: oid, ref: "Achievement", required: true },
  earnedAt: { type: Date, default: Date.now },
}, timestamps);
UserAchievementSchema.index({ user: 1, achievement: 1 }, { unique: true });

export interface IMission extends Document {
  title: string; description: string; type: string; startDate: Date; endDate: Date;
  xpReward: number; requirements: string; status: string; maxParticipants?: number; isDemo: boolean;
}
const MissionSchema = new Schema<IMission>({
  title: { type: String, required: true }, description: String,
  type: { type: String, default: "plant" }, startDate: { type: Date, default: Date.now },
  endDate: { type: Date, required: true }, xpReward: { type: Number, default: 30 },
  requirements: String, status: { type: String, enum: ["active", "upcoming", "ended"], default: "active", index: true },
  maxParticipants: Number, isDemo: { type: Boolean, default: false },
}, timestamps);

export interface IUserMission extends Document {
  user: Types.ObjectId; mission: Types.ObjectId; progress: number; status: string;
}
const UserMissionSchema = new Schema<IUserMission>({
  user: { type: oid, ref: "User", required: true }, mission: { type: oid, ref: "Mission", required: true },
  progress: { type: Number, default: 0 }, status: { type: String, enum: ["joined", "completed"], default: "joined" },
}, timestamps);
UserMissionSchema.index({ user: 1, mission: 1 }, { unique: true });

export interface ICommunityForest extends Document {
  name: string; description?: string; coverImage?: string; division: string; district: string;
  location?: string; organizer: Types.ObjectId; goalTrees: number; status: string; isDemo: boolean;
}
const CommunityForestSchema = new Schema<ICommunityForest>({
  name: { type: String, required: true }, description: String, coverImage: String,
  division: { type: String, required: true }, district: { type: String, required: true },
  location: String, organizer: { type: oid, ref: "User", required: true },
  goalTrees: { type: Number, default: 100 }, status: { type: String, enum: ["active", "completed", "paused"], default: "active" },
  isDemo: { type: Boolean, default: false },
}, timestamps);

export interface IForestMembership extends Document { forest: Types.ObjectId; user: Types.ObjectId; role: string; }
const ForestMembershipSchema = new Schema<IForestMembership>({
  forest: { type: oid, ref: "CommunityForest", required: true },
  user: { type: oid, ref: "User", required: true },
  role: { type: String, enum: ["member", "organizer"], default: "member" },
}, timestamps);
ForestMembershipSchema.index({ forest: 1, user: 1 }, { unique: true });

export interface IStory extends Document {
  title: string; content: string; coverImage?: string; tree?: Types.ObjectId;
  author: Types.ObjectId; visibility: string; moderationStatus: string; isDemo: boolean;
}
const StorySchema = new Schema<IStory>({
  title: { type: String, required: true, maxlength: 200 }, content: { type: String, required: true },
  coverImage: String, tree: { type: oid, ref: "Tree" }, author: { type: oid, ref: "User", required: true },
  visibility: { type: String, enum: ["public", "private"], default: "public" },
  moderationStatus: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
  isDemo: { type: Boolean, default: false },
}, timestamps);

export interface IComment extends Document {
  targetType: string; targetId: Types.ObjectId; author: Types.ObjectId; content: string;
}
const CommentSchema = new Schema<IComment>({
  targetType: { type: String, enum: ["story", "tree"], required: true },
  targetId: { type: oid, required: true, index: true },
  author: { type: oid, ref: "User", required: true },
  content: { type: String, required: true, maxlength: 1000 },
}, timestamps);

export interface IReport extends Document {
  reporter: Types.ObjectId; targetType: string; targetId: string; reason: string; status: string;
}
const ReportSchema = new Schema<IReport>({
  reporter: { type: oid, ref: "User", required: true },
  targetType: { type: String, required: true }, targetId: { type: String, required: true },
  reason: { type: String, required: true, maxlength: 1000 },
  status: { type: String, enum: ["open", "reviewed", "resolved"], default: "open", index: true },
}, timestamps);

export interface INotification extends Document {
  user: Types.ObjectId; title: string; message: string; type: string; read: boolean; link?: string;
}
const NotificationSchema = new Schema<INotification>({
  user: { type: oid, ref: "User", required: true, index: true },
  title: { type: String, required: true }, message: { type: String, required: true },
  type: { type: String, default: "info" }, read: { type: Boolean, default: false, index: true }, link: String,
}, timestamps);

export interface IContactMessage extends Document {
  name: string; email: string; subject?: string; message: string; status: string;
}
const ContactMessageSchema = new Schema<IContactMessage>({
  name: { type: String, required: true }, email: { type: String, required: true },
  subject: String, message: { type: String, required: true, maxlength: 5000 },
  status: { type: String, enum: ["new", "read", "replied"], default: "new" },
}, timestamps);

export interface IVerificationHistory extends Document {
  tree: Types.ObjectId; reviewer: Types.ObjectId; action: string; reason?: string;
}
const VerificationHistorySchema = new Schema<IVerificationHistory>({
  tree: { type: oid, ref: "Tree", required: true, index: true },
  reviewer: { type: oid, ref: "User", required: true },
  action: { type: String, enum: ["approved", "rejected", "evidence_requested"], required: true },
  reason: String,
}, timestamps);

export interface IPlatformSetting extends Document { key: string; value: unknown; description?: string; }
const PlatformSettingSchema = new Schema<IPlatformSetting>({
  key: { type: String, required: true, unique: true }, value: { type: Schema.Types.Mixed }, description: String,
}, timestamps);

function m<T extends Document>(name: string, schema: Schema<T>): mongoose.Model<T> {
  return (models[name] as mongoose.Model<T>) || model<T>(name, schema);
}

export const User = m<IUser>("User", UserSchema);
export const UserProfile = m<IUserProfile>("UserProfile", UserProfileSchema);
export const TreeSpecies = m<ITreeSpecies>("TreeSpecies", TreeSpeciesSchema);
export const Tree = m<ITree>("Tree", TreeSchema);
export const TreeUpdate = m<ITreeUpdate>("TreeUpdate", TreeUpdateSchema);
export const TreeAdoption = m<ITreeAdoption>("TreeAdoption", TreeAdoptionSchema);
export const VirtualGarden = m<IVirtualGarden>("VirtualGarden", VirtualGardenSchema);
export const VirtualTree = m<IVirtualTree>("VirtualTree", VirtualTreeSchema);
export const XPTransaction = m<IXPTransaction>("XPTransaction", XPTransactionSchema);
export const Achievement = m<IAchievement>("Achievement", AchievementSchema);
export const UserAchievement = m<IUserAchievement>("UserAchievement", UserAchievementSchema);
export const Mission = m<IMission>("Mission", MissionSchema);
export const UserMission = m<IUserMission>("UserMission", UserMissionSchema);
export const CommunityForest = m<ICommunityForest>("CommunityForest", CommunityForestSchema);
export const ForestMembership = m<IForestMembership>("ForestMembership", ForestMembershipSchema);
export const Story = m<IStory>("Story", StorySchema);
export const Comment = m<IComment>("Comment", CommentSchema);
export const Report = m<IReport>("Report", ReportSchema);
export const Notification = m<INotification>("Notification", NotificationSchema);
export const ContactMessage = m<IContactMessage>("ContactMessage", ContactMessageSchema);
export const VerificationHistory = m<IVerificationHistory>("VerificationHistory", VerificationHistorySchema);
export const PlatformSetting = m<IPlatformSetting>("PlatformSetting", PlatformSettingSchema);
