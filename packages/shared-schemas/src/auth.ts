import { z } from "zod";
import { LocaleSchema } from "./common";

export const UserRoleSchema = z.enum(["owner", "collaborator", "admin"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
  passwordConfirm: z.string(),
  locale: LocaleSchema.default("en"),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  rememberMe: z.boolean().optional(),
});

export const VerifyEmailSchema = z.object({
  token: z.string(),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const ResetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(8).max(100),
  passwordConfirm: z.string(),
});

export const UpdateProfileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  locale: LocaleSchema.optional(),
  avatar: z.string().url().optional(),
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8).max(100),
  newPasswordConfirm: z.string(),
});

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().nullable(),
  role: UserRoleSchema,
  locale: LocaleSchema,
  avatar: z.string().url().nullable(),
  emailVerifiedAt: z.date().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;
