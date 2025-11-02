import { z } from "zod";
import { IdSchema } from "./common";

export const ColorTokensSchema = z.object({
  bg: z.string(),
  surface: z.string(),
  text: z.string(),
  muted: z.string(),
  accent: z.string(),
  accentForeground: z.string(),
  border: z.string(),
});

export const TypographyTokensSchema = z.object({
  fontFamily: z.string(),
  headingFamily: z.string().optional(),
  baseSize: z.string(),
  scaleRatio: z.number(),
});

export const SpacingTokensSchema = z.object({
  xs: z.string(),
  sm: z.string(),
  md: z.string(),
  lg: z.string(),
  xl: z.string(),
  "2xl": z.string(),
});

export const ThemeTokensSchema = z.object({
  colors: ColorTokensSchema,
  typography: TypographyTokensSchema,
  spacing: SpacingTokensSchema,
  radii: z.record(z.string(), z.string()).optional(),
  shadows: z.record(z.string(), z.string()).optional(),
});

export const ThemeSchema = z.object({
  id: IdSchema,
  projectId: IdSchema,
  tokens: ThemeTokensSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const UpdateThemeSchema = z.object({
  tokens: ThemeTokensSchema,
});

export type Theme = z.infer<typeof ThemeSchema>;
export type ThemeTokens = z.infer<typeof ThemeTokensSchema>;
