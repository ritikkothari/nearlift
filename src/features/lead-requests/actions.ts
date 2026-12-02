"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { ROUTES } from "@/constants/routes";
import { ERRORS } from "@/constants/validation";
import { isAdmin } from "@/lib/server/admin-session";
import { isRateLimited } from "@/lib/server/rate-limit";
import { fieldErrorsFrom } from "@/lib/validation";
import {
  adsRequestSchema,
  HONEYPOT_FIELD,
  LEAD_STATUSES,
  websiteRequestSchema,
  type Lead,
  type LeadFormState,
  type LeadKind,
  type LeadStatus,
} from "./schema";
import { saveLead, updateLeadStatus } from "./store";

const MULTI_VALUE_FIELDS = ["needs", "adTypes"] as const;

function formToObject(formData: FormData): Record<string, unknown> {
  const data: Record<string, unknown> = Object.fromEntries(formData);
  for (const field of MULTI_VALUE_FIELDS) data[field] = formData.getAll(field);
  return data;
}

const newTicketId = () => `NL-${randomBytes(4).toString("hex").toUpperCase()}`;

async function submitLead(kind: LeadKind, schema: z.ZodType, formData: FormData): Promise<LeadFormState> {
  // Bots fill in the hidden field; pretend it worked and drop it.
  if (formData.get(HONEYPOT_FIELD)) return { status: "success", ticketId: newTicketId(), email: "" };

  if (await isRateLimited({ key: "lead", limit: 5, windowMs: 10 * 60_000 })) {
    return { status: "error", message: ERRORS.rateLimited };
  }

  const parsed = schema.safeParse(formToObject(formData));
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  // Consent is required to submit but isn't stored with the lead.
  const fields = { ...(parsed.data as Record<string, unknown>) };
  delete fields.consent;
  const lead = { ...fields, id: newTicketId(), kind, status: "New", createdAt: new Date().toISOString() } as Lead;

  try {
    await saveLead(lead);
  } catch (error) {
    console.error("[leads] save failed", error);
    return { status: "error", message: ERRORS.requestFailed };
  }
  return { status: "success", ticketId: lead.id, email: lead.email };
}

export async function submitWebsiteRequest(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  return submitLead("website", websiteRequestSchema, formData);
}

export async function submitAdsRequest(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  return submitLead("ads", adsRequestSchema, formData);
}

/** Inbox: change a lead's status. Admin only. */
export async function setLeadStatus(formData: FormData): Promise<void> {
  if (!(await isAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as LeadStatus;
  if (!id || !LEAD_STATUSES.includes(status)) return;
  await updateLeadStatus(id, status);
  revalidatePath(ROUTES.adminInbox);
}
