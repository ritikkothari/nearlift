"use client";

import { ChoiceGroup, SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { DOMAIN_OPTIONS, TIMELINE_OPTIONS, WEBSITE_NEEDS, WEBSITE_PAGE } from "@/constants/content/services";
import { submitWebsiteRequest } from "../actions";
import { LeadFormShell } from "./lead-form-shell";

export function WebsiteRequestForm() {
  return (
    <LeadFormShell
      kind="website"
      action={submitWebsiteRequest}
      title={WEBSITE_PAGE.formTitle}
      description={WEBSITE_PAGE.formDescription}
      submitLabel={WEBSITE_PAGE.submitLabel}
    >
      {(errors) => (
        <>
          <ChoiceGroup legend="What do you need?" name="needs" options={WEBSITE_NEEDS} error={errors.needs} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Current website" name="currentSite" type="url" placeholder="https://" hint="If any" error={errors.currentSite} />
            <SelectField label="Do you own a domain?" name="ownsDomain" defaultValue={DOMAIN_OPTIONS[0]}>
              {DOMAIN_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
            <SelectField label="When do you need it?" name="timeline" defaultValue={TIMELINE_OPTIONS[1]}>
              {TIMELINE_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
            <TextField label="Budget range" name="budgetRange" hint="Optional" error={errors.budgetRange} />
          </div>
          <TextField label="Websites you like" name="references" hint="Optional" error={errors.references} />
          <TextAreaField label="Tell us more" name="notes" error={errors.notes} />
        </>
      )}
    </LeadFormShell>
  );
}
