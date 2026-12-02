"use client";

import { useActionState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-fields";
import { loginAdmin, type LoginState } from "../actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAdmin, {});
  return (
    <form action={formAction} className="space-y-5">
      <TextField label="Admin key" name="key" type="password" autoComplete="current-password" required />
      {state.error && <Alert tone="error" title={state.error} />}
      <Button type="submit" loading={pending} className="w-full">
        Sign in
      </Button>
    </form>
  );
}
