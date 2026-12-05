import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

export const treeSchema = z.object({
  name: z.string().min(2).max(120),
  speciesId: z.string().min(1),
  plantingDate: z.string().min(1),
  division: z.string().min(1), district: z.string().min(1), upazila: z.string().optional(),
  location: z.string().min(3), latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  description: z.string().max(2000).optional(),
  plantationType: z.string().optional(), visibility: z.enum(["public", "private"]).optional(),
});

export const treeUpdateSchema = z.object({
  type: z.enum(["watering", "fertilizer", "health", "photo", "survival", "note"]),
  note: z.string().max(1000).optional(), imageUrl: z.string().url().optional().or(z.literal("")),
  idempotencyKey: z.string().optional(),
});

export const adoptionSchema = z.object({ treeId: z.string().min(1), message: z.string().max(1000).optional() });
export const forestSchema = z.object({
  name: z.string().min(2).max(120), description: z.string().max(2000).optional(),
  division: z.string().min(1), district: z.string().min(1), location: z.string().optional(),
  goalTrees: z.number().int().min(1).max(100000).optional(), coverImage: z.string().url().optional().or(z.literal("")),
});
export const storySchema = z.object({
  title: z.string().min(3).max(200), content: z.string().min(20),
  treeId: z.string().optional(), coverImage: z.string().url().optional().or(z.literal("")),
  visibility: z.enum(["public", "private"]).optional(),
});
export const contactSchema = z.object({
  name: z.string().min(2).max(100), email: z.string().email(),
  subject: z.string().max(200).optional(), message: z.string().min(10).max(5000),
});
export const missionSchema = z.object({
  title: z.string().min(3), description: z.string().optional(),
  type: z.string().optional(), endDate: z.string().min(1),
  xpReward: z.number().int().min(0).max(1000).optional(), requirements: z.string().optional(),
  status: z.enum(["active", "upcoming", "ended"]).optional(),
});
