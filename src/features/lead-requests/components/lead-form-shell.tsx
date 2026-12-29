"use client";

import { motion } from "motion/react";
import { startTransition, useActionState, useEffect, type FormEvent, type ReactNode } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox, TextField } from "@/components/ui/form-fields";
import { REQUEST_CONSENT_TEXT } from "@/constants/content/services";
import { RESPONSE_TIME } from "@/constants/site";
import { trackLead } from "@/features/analytics/track";
import { HONEYPOT_FIELD, type LeadFormState, type LeadKind } from "../schema";

const INITIAL_STATE: LeadFormState = { status: "idle" };

interface LeadFormShellProps {
  kind: LeadKind;
  action: (prev: LeadFormState, formData: FormData) => Promise<LeadFormState>;
  title: string;
  description: string;
  note?: string;
  submitLabel: string;
  /** Kind-specific fields, given the current field errors. */
  children: (fieldErrors: Record<string, string>) => ReactNode;
}

/** Shared frame for the website and ads request forms: contact fields, consent, submit, success. */
export function LeadFormShell({ kind, action, title, description, note, submitLabel, children }: LeadFormShellProps) {
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  useEffect(() => {
    if (state.status === "success") trackLead(kind);
  }, [state, kind]);

  // Submit in a transition rather than via <form action>, which would clear
  // every field after each submit, including when validation fails.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  if (state.status === "success") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-xl border border-success/25 bg-success-soft p-8">
        <h3 className="text-[1.9rem]">Request received</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Your ticket number is <b className="font-semibold text-ink">{state.ticketId}</b>. We&apos;ll review your details and reply
          {state.email ? (
            <>
              {" "}
              to <b className="font-semibold text-ink">{state.email}</b>
            </>
          ) : null}{" "}
          within {RESPONSE_TIME}.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="gold-edge rounded-lg border border-line bg-surface p-5 shadow-card sm:p-8" noValidate>
      <h3 className="text-[1.9rem]">{title}</h3>
      <p className="mt-1 text-[15px] text-muted">{description}</p>
      {note && <p className="mt-4 rounded-xl border border-gold-light border-l-4 border-l-brand bg-white p-3.5 text-sm text-ink">{note}</p>}

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField label="Your name" name="name" autoComplete="name" required error={errors.name} />
        <TextField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
        <TextField label="Phone or WhatsApp" name="phone" type="tel" autoComplete="tel" hint="Optional" error={errors.phone} />
        <TextField label="Business name" name="businessName" autoComplete="organization" required error={errors.businessName} />
        <TextField label="Business type" name="businessType" placeholder="e.g. Bakery" error={errors.businessType} />
        <TextField label="City and country" name="location" placeholder="e.g. Austin, United States" error={errors.location} />
      </div>

      <div className="mt-6 space-y-5">{children(errors)}</div>

      {state.status === "error" && <Alert tone="error" className="mt-6" title={state.message} />}

      <Checkbox name="consent" label={REQUEST_CONSENT_TEXT} error={errors.consent} className="mt-6" required />
      <Button type="submit" size="lg" loading={pending} className="mt-6 w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
