"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-4xl font-medium">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">Please try again. If it keeps happening, come back in a few minutes.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href={ROUTES.home} variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </div>
  );
}
