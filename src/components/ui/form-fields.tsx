"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const CONTROL =
  "block h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[15px] text-ink placeholder:text-subtle transition-colors hover:border-line-strong focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/15 aria-invalid:border-danger aria-invalid:ring-danger-soft disabled:bg-surface-sunken disabled:text-subtle";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}

/** Label + control + hint/error, wired up with ids for screen readers. */
export function Field({ label, error, hint, required, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label}
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

type FieldShellProps = Omit<FieldProps, "children">;

export function TextField({ label, error, hint, required, className, ...input }: FieldShellProps & ComponentProps<"input">) {
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      {({ id, describedBy, invalid }) => (
        <input id={id} required={required} aria-describedby={describedBy} aria-invalid={invalid || undefined} className={CONTROL} {...input} />
      )}
    </Field>
  );
}

export function TextAreaField({ label, error, hint, required, className, ...textarea }: FieldShellProps & ComponentProps<"textarea">) {
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          rows={4}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(CONTROL, "h-auto py-2.5")}
          {...textarea}
        />
      )}
    </Field>
  );
}

interface SelectFieldProps extends FieldShellProps, Omit<ComponentProps<"select">, "children"> {
  children: ReactNode;
}

export function SelectField({ label, error, hint, required, className, children, ...select }: SelectFieldProps) {
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(CONTROL, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22%235b6478%22%20stroke-width=%221.6%22><path%20d=%22m4%206%204%204%204-4%22/></svg>')] bg-[length:16px] bg-[right_0.75rem_center] bg-no-repeat pr-9")}
          {...select}
        >
          {children}
        </select>
      )}
    </Field>
  );
}

interface ChoiceGroupProps {
  legend: string;
  name: string;
  options: readonly string[];
  defaultValues?: readonly string[];
  error?: string;
}

/** Multi-select as pill checkboxes (keyboard: Tab + Space). */
export function ChoiceGroup({ legend, name, options, defaultValues = [], error }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink-soft">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm text-ink transition-colors hover:border-gold has-checked:border-emerald has-checked:bg-emerald has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold"
          >
            <input type="checkbox" name={name} value={option} defaultChecked={defaultValues.includes(option)} className="sr-only" />
            <span aria-hidden="true" className="text-base leading-none text-subtle group-has-checked:text-gold-bright">
              ✓
            </span>
            {option}
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
    </fieldset>
  );
}

interface SwitchProps extends Omit<ComponentProps<"input">, "type"> {
  label: string;
}

export function Switch({ label, className, ...input }: SwitchProps) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-ink", className)}>
      <span className="relative inline-flex">
        <input type="checkbox" role="switch" className="peer sr-only" {...input} />
        <span className="h-6 w-10 rounded-full bg-line-strong transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand" />
        <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
      </span>
      {label}
    </label>
  );
}

export function Checkbox({ label, error, className, ...input }: { label: ReactNode; error?: string } & Omit<ComponentProps<"input">, "type">) {
  return (
    <div className={className}>
      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted">
        <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand" aria-invalid={Boolean(error) || undefined} {...input} />
        <span>{label}</span>
      </label>
      {error && <p className="mt-1 text-xs font-medium text-danger">{error}</p>}
    </div>
  );
}
