import { z } from "zod";
import { IdSchema, LocalizedContentSchema } from "./common";

export const SectionTypeSchema = z.enum([
  "hero",
  "hero-3d",
  "about",
  "skills",
  "projects",
  "experience",
  "services",
  "pricing",
  "testimonials",
  "contact",
  "footer",
]);

export type SectionType = z.infer<typeof SectionTypeSchema>;

export const EffectsConfigSchema = z.object({
  parallaxDepth: z.number().min(0).max(10).default(0),
  blurIntensity: z.number().min(0).max(100).default(0),
  enable3D: z.boolean().default(false),
  enableGlass: z.boolean().default(false),
});

export const SectionDataSchema = z.object({
  title: LocalizedContentSchema.optional(),
  subtitle: LocalizedContentSchema.optional(),
  description: LocalizedContentSchema.optional(),
  content: z.record(z.string(), z.any()).optional(),
});

export const CreateSectionSchema = z.object({
  pageId: IdSchema,
  type: SectionTypeSchema,
  order: z.number().int().default(0),
  data: SectionDataSchema.default({}),
  effects: EffectsConfigSchema.default({}),
  hidden: z.boolean().default(false),
});

export const UpdateSectionSchema = z.object({
  type: SectionTypeSchema.optional(),
  order: z.number().int().optional(),
  data: SectionDataSchema.optional(),
  effects: EffectsConfigSchema.optional(),
  hidden: z.boolean().optional(),
});

export const SectionSchema = z.object({
  id: IdSchema,
  pageId: IdSchema,
  type: SectionTypeSchema,
  order: z.number().int(),
  data: SectionDataSchema,
  effects: EffectsConfigSchema,
  hidden: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Section = z.infer<typeof SectionSchema>;
export type EffectsConfig = z.infer<typeof EffectsConfigSchema>;
export type SectionData = z.infer<typeof SectionDataSchema>;
