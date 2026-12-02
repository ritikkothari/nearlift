"use client";

import { ChoiceGroup, SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { AD_EXPERIENCE, AD_GOALS, AD_TYPES, ADS_PAGE, START_OPTIONS } from "@/constants/content/services";
import { submitAdsRequest } from "../actions";
import { LeadFormShell } from "./lead-form-shell";

export function AdsRequestForm() {
  return (
    <LeadFormShell
      kind="ads"
      action={submitAdsRequest}
      title={ADS_PAGE.formTitle}
      description={ADS_PAGE.formDescription}
      note={ADS_PAGE.offerNote}
      submitLabel={ADS_PAGE.submitLabel}
    >
      {(errors) => (
        <>
          <ChoiceGroup legend="Which ads do you want?" name="adTypes" options={AD_TYPES} error={errors.adTypes} />
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField label="Main goal" name="goal" defaultValue={AD_GOALS[0]}>
              {AD_GOALS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
            <SelectField label="Run ads before?" name="experience" defaultValue={AD_EXPERIENCE[0]}>
              {AD_EXPERIENCE.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
            <TextField label="Monthly ad budget" name="adBudget" hint="Optional" error={errors.adBudget} />
            <TextField label="Website or Instagram" name="website" hint="If any" error={errors.website} />
            <SelectField label="When do you want to start?" name="startWhen" defaultValue={START_OPTIONS[0]}>
              {START_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
          </div>
          <TextAreaField label="Tell us more" name="notes" error={errors.notes} />
        </>
      )}
    </LeadFormShell>
  );
}
