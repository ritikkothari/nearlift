"use server";

import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { ERRORS } from "@/constants/validation";
import { adminKeyMatches, endAdminSession, isAdminConfigured, startAdminSession } from "@/lib/server/admin-session";
import { isRateLimited } from "@/lib/server/rate-limit";

export interface LoginState {
  error?: string;
}

export async function loginAdmin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminConfigured()) return { error: "Set ADMIN_KEY in your environment to enable the inbox." };
  if (await isRateLimited({ key: "admin-login", limit: 5, windowMs: 15 * 60_000 })) return { error: ERRORS.rateLimited };
  if (!adminKeyMatches(String(formData.get("key") ?? ""))) return { error: "That key didn't match." };
  await startAdminSession();
  redirect(ROUTES.adminInbox);
}

export async function logoutAdmin(): Promise<void> {
  await endAdminSession();
  redirect(ROUTES.admin);
}
