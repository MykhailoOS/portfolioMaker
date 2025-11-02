import { z } from "zod";

export const LocaleSchema = z.enum(["en", "uk", "ru", "pl"]);
export type Locale = z.infer<typeof LocaleSchema>;

export const LocalizedContentSchema = z.record(LocaleSchema, z.string());

export const PaginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

export const IdSchema = z.string().uuid();

export const SlugSchema = z
  .string()
  .min(3)
  .max(100)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const SeoSchema = z.object({
  title: LocalizedContentSchema.optional(),
  description: LocalizedContentSchema.optional(),
  image: z.string().url().optional(),
  keywords: z.array(z.string()).optional(),
});
