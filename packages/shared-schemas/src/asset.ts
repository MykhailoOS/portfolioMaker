import { z } from "zod";
import { IdSchema, LocalizedContentSchema } from "./common";

export const AssetTypeSchema = z.enum(["image", "video", "document"]);

export const FocalPointSchema = z.object({
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
});

export const CreateAssetSchema = z.object({
  projectId: IdSchema,
  key: z.string(),
  type: AssetTypeSchema,
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  size: z.number().int().positive(),
  mimeType: z.string(),
  focalPoint: FocalPointSchema.optional(),
  alt: LocalizedContentSchema.optional(),
});

export const UpdateAssetSchema = z.object({
  focalPoint: FocalPointSchema.optional(),
  alt: LocalizedContentSchema.optional(),
});

export const AssetSchema = z.object({
  id: IdSchema,
  projectId: IdSchema,
  key: z.string(),
  type: AssetTypeSchema,
  width: z.number().int().nullable(),
  height: z.number().int().nullable(),
  size: z.number().int(),
  mimeType: z.string(),
  focalPoint: FocalPointSchema.nullable(),
  alt: LocalizedContentSchema.nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Asset = z.infer<typeof AssetSchema>;
