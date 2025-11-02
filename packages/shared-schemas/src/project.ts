import { z } from "zod";
import { LocaleSchema, SlugSchema, SeoSchema, IdSchema } from "./common";

export const CreateProjectSchema = z.object({
  name: z.string().min(1).max(100),
  slug: SlugSchema.optional(),
  defaultLocale: LocaleSchema.default("en"),
  enabledLocales: z.array(LocaleSchema).default(["en"]),
  templateId: IdSchema.optional(),
});

export const UpdateProjectSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  slug: SlugSchema.optional(),
  defaultLocale: LocaleSchema.optional(),
  enabledLocales: z.array(LocaleSchema).optional(),
});

export const ProjectSchema = z.object({
  id: IdSchema,
  userId: IdSchema,
  name: z.string(),
  slug: SlugSchema,
  defaultLocale: LocaleSchema,
  enabledLocales: z.array(LocaleSchema),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const PageSchema = z.object({
  id: IdSchema,
  projectId: IdSchema,
  path: z.string(),
  order: z.number().int(),
  seo: SeoSchema.optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreatePageSchema = z.object({
  projectId: IdSchema,
  path: z.string().regex(/^\/[a-z0-9\-\/]*$/),
  order: z.number().int().default(0),
  seo: SeoSchema.optional(),
});

export const UpdatePageSchema = z.object({
  path: z.string().regex(/^\/[a-z0-9\-\/]*$/).optional(),
  order: z.number().int().optional(),
  seo: SeoSchema.optional(),
});

export type Project = z.infer<typeof ProjectSchema>;
export type Page = z.infer<typeof PageSchema>;
