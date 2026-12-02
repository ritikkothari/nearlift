import { z } from "zod";
import { COUNTRY_CODES } from "@/constants/countries";
import { VALIDATION } from "@/constants/validation";

/**
 * What the owner tells us about their business. Shared by every AI tool
 * (market report, 4-week plan, Instagram plan, offline ideas).
 */
export const businessProfileSchema = z.object({
  businessType: z.string().trim().min(2, VALIDATION.businessType).max(80),
  city: z.string().trim().min(2, VALIDATION.city).max(80),
  countryCode: z.enum(COUNTRY_CODES, { error: VALIDATION.country }),
  currency: z.string().trim().length(3),
  budget: z.coerce.number().min(0, VALIDATION.budgetMin).max(100_000_000),
  zeroBudget: z.boolean().default(false),
  differentiator: z.string().trim().max(400).optional().default(""),
  competitors: z.string().trim().max(400).optional().default(""),
});

export type BusinessProfile = z.infer<typeof businessProfileSchema>;

/** Summary of the profile shown above every generated result. */
export interface ResultContext {
  businessType: string;
  city: string;
  countryName: string;
  currency: string;
  budget: number;
}
