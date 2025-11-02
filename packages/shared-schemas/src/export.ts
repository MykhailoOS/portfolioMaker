import { z } from "zod";
import { IdSchema, LocaleSchema } from "./common";

export const ExportStatusSchema = z.enum(["queued", "running", "success", "failed"]);
export type ExportStatus = z.infer<typeof ExportStatusSchema>;

export const CreateExportSchema = z.object({
  projectId: IdSchema,
  locales: z.array(LocaleSchema).optional(),
});

export const ExportJobSchema = z.object({
  id: IdSchema,
  projectId: IdSchema,
  status: ExportStatusSchema,
  bundleKey: z.string().nullable(),
  size: z.number().int().nullable(),
  error: z.string().nullable(),
  downloadUrl: z.string().url().nullable(),
  createdAt: z.date(),
  finishedAt: z.date().nullable(),
});

export type ExportJob = z.infer<typeof ExportJobSchema>;
