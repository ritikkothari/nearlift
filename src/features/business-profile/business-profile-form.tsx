"use client";

import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { SelectField, Switch, TextAreaField, TextField } from "@/components/ui/form-fields";
import { BUSINESS_TYPE_GROUPS, DEFAULT_BUSINESS_TYPE, OTHER_BUSINESS_TYPE } from "@/constants/business-types";
import { COUNTRIES_BY_NAME, CURRENCIES, getCountry } from "@/constants/countries";
import { BUSINESS_FORM } from "@/constants/content/tools";
import { useDetectedCountry } from "@/hooks/use-detected-country";
import { cn } from "@/lib/utils";
import type { BusinessProfile } from "./schema";

export interface ProfileAction {
  id: string;
  label: string;
  variant?: ButtonVariant;
  onRun: (profile: BusinessProfile) => void;
}

interface BusinessProfileFormProps {
  /** "required" and "zero-allowed" show the budget field; "zero-allowed" adds the Zero budget switch. */
  budgetMode: "required" | "zero-allowed" | "ignored";
  actions: readonly ProfileAction[];
  onSample: (zeroBudget: boolean) => void;
  sampleLabel: string;
  pending: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
  trustPoints?: readonly string[];
}

/** The "tell us about your business" form shared by every AI tool. */
export function BusinessProfileForm({
  budgetMode,
  actions,
  onSample,
  sampleLabel,
  pending,
  error,
  fieldErrors,
  trustPoints,
}: BusinessProfileFormProps) {
  const detectedCountry = useDetectedCountry();
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [currency, setCurrency] = useState<string | null>(null);
  const [businessType, setBusinessType] = useState(DEFAULT_BUSINESS_TYPE);
  const [zeroBudget, setZeroBudget] = useState(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  // Until the visitor picks one, follow the detected country.
  const country = getCountry(countryCode ?? detectedCountry);
  const selectedCurrency = currency ?? country?.currency ?? "USD";
  const showBudget = budgetMode !== "ignored";
  const budgetDisabled = budgetMode === "zero-allowed" && zeroBudget;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const action = actions.find((a) => a.id === submitter?.value) ?? actions[0]!;
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setActiveAction(action.id);
    action.onRun({
      businessType: businessType === OTHER_BUSINESS_TYPE ? text("otherBusinessType") : businessType,
      city: text("city"),
      countryCode: (country?.code ?? detectedCountry) as BusinessProfile["countryCode"],
      currency: selectedCurrency,
      budget: showBudget && !budgetDisabled ? Number(text("budget")) || 0 : 0,
      zeroBudget: budgetDisabled,
      differentiator: text("differentiator"),
      competitors: text("competitors"),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="gold-edge rounded-lg border border-line bg-surface p-5 shadow-card sm:p-8" aria-busy={pending}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <SelectField
          label={BUSINESS_FORM.businessType}
          name="businessType"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          error={fieldErrors.businessType}
          className="lg:col-span-2"
        >
          {BUSINESS_TYPE_GROUPS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </optgroup>
          ))}
          <option value={OTHER_BUSINESS_TYPE}>Other (type below)</option>
        </SelectField>

        <SelectField
          label={BUSINESS_FORM.country}
          name="countryCode"
          value={country?.code ?? detectedCountry}
          onChange={(e) => {
            setCountryCode(e.target.value);
            setCurrency(null);
          }}
          error={fieldErrors.countryCode}
        >
          {COUNTRIES_BY_NAME.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </SelectField>

        <TextField
          label={BUSINESS_FORM.city}
          name="city"
          placeholder={BUSINESS_FORM.cityPlaceholder}
          autoComplete="address-level2"
          required
          error={fieldErrors.city}
        />

        {businessType === OTHER_BUSINESS_TYPE && (
          <TextField
            label={BUSINESS_FORM.otherBusinessType}
            name="otherBusinessType"
            placeholder={BUSINESS_FORM.otherBusinessPlaceholder}
            required
            error={fieldErrors.businessType}
            className="lg:col-span-2"
          />
        )}

        {showBudget && (
          <div className="lg:col-span-2">
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <SelectField label={BUSINESS_FORM.currency} name="currency" value={selectedCurrency} onChange={(e) => setCurrency(e.target.value)} disabled={budgetDisabled}>
                {CURRENCIES.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </SelectField>
              <TextField
                label={`${BUSINESS_FORM.budget} (${selectedCurrency})`}
                name="budget"
                type="number"
                inputMode="numeric"
                min={0}
                step="any"
                placeholder={`e.g. ${country?.suggestedBudget ?? 500}`}
                required={!budgetDisabled}
                disabled={budgetDisabled}
                error={fieldErrors.budget}
              />
            </div>
            {budgetMode === "zero-allowed" && (
              <Switch label={BUSINESS_FORM.zeroBudget} checked={zeroBudget} onChange={(e) => setZeroBudget(e.target.checked)} className="mt-3" />
            )}
          </div>
        )}

        <details className="group md:col-span-2 lg:col-span-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ink">
            <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
            {BUSINESS_FORM.moreDetails}
          </summary>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <TextAreaField label={BUSINESS_FORM.differentiator} name="differentiator" placeholder={BUSINESS_FORM.differentiatorPlaceholder} rows={3} maxLength={400} />
            <TextAreaField label={BUSINESS_FORM.competitors} name="competitors" placeholder={BUSINESS_FORM.competitorsPlaceholder} rows={3} maxLength={400} />
          </div>
        </details>
      </div>

      {error && <Alert tone="error" className="mt-6" title={error} />}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {actions.map((action, index) => (
          <Button
            key={action.id}
            type="submit"
            value={action.id}
            variant={action.variant ?? (index === 0 ? "primary" : "secondary")}
            size="lg"
            loading={pending && activeAction === action.id}
            disabled={pending}
          >
            {action.label}
          </Button>
        ))}
        <Button variant="link" onClick={() => onSample(budgetDisabled)} disabled={pending}>
          {sampleLabel}
        </Button>
      </div>

      {trustPoints && (
        <ul className={cn("mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted")}>
          {trustPoints.map((point) => (
            <li key={point}>✓ {point}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
