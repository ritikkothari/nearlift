import { z } from "zod";
import {
  AD_EXPERIENCE,
  AD_GOALS,
  AD_TYPES,
  DOMAIN_OPTIONS,
  START_OPTIONS,
  TIMELINE_OPTIONS,
  WEBSITE_NEEDS,
} from "@/constants/content/services";
import { VALIDATION } from "@/constants/validation";

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

/** Fields both request forms share. */
const contactSchema = z.object({
  name: z.string().trim().min(2, VALIDATION.name).max(80),
  email: z.email(VALIDATION.email).trim().max(120),
  phone: optionalText(40),
  businessName: z.string().trim().min(2, VALIDATION.businessName).max(120),
  businessType: optionalText(80),
  location: optionalText(120),
  notes: optionalText(2000),
  consent: z.literal("on", { error: VALIDATION.consent }),
});

export const websiteRequestSchema = contactSchema.extend({
  needs: z.array(z.enum(WEBSITE_NEEDS)).default([]),
  currentSite: optionalText(200),
  ownsDomain: z.enum(DOMAIN_OPTIONS).default("Not sure"),
  timeline: z.enum(TIMELINE_OPTIONS).default("Within a month"),
  budgetRange: optionalText(80),
  references: optionalText(500),
});

export const adsRequestSchema = contactSchema.extend({
  adTypes: z.array(z.enum(AD_TYPES)).default([]),
  goal: z.enum(AD_GOALS).default("More calls"),
  experience: z.enum(AD_EXPERIENCE).default("No, first time"),
  adBudget: optionalText(80),
  website: optionalText(200),
  startWhen: z.enum(START_OPTIONS).default("As soon as possible"),
});

export type WebsiteRequest = z.infer<typeof websiteRequestSchema>;
export type AdsRequest = z.infer<typeof adsRequestSchema>;

export const LEAD_STATUSES = ["New", "Contacted", "Done"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export type LeadKind = "website" | "ads";

export type Lead = { id: string; status: LeadStatus; createdAt: string } & (
  | ({ kind: "website" } & Omit<WebsiteRequest, "consent">)
  | ({ kind: "ads" } & Omit<AdsRequest, "consent">)
);

/** Result of submitting a request form (for useActionState). */
export type LeadFormState =
  | { status: "idle" }
  | { status: "success"; ticketId: string; email: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> };

/** Hidden field that only bots fill in. */
export const HONEYPOT_FIELD = "company_website";
