import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "NearLift – Owner sign in", robots: { index: false } };

async function KeyError({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const { error } = await searchParams;
  return error ? <p className="note" style={{ color: "var(--warn)" }}>That key didn&apos;t match.</p> : null;
}

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <main className="wrap" style={{ maxWidth: 420, paddingTop: 80 }}>
      <form className="card" method="post" action="/api/admin" style={{ display: "block" }}>
        <h2>Owner sign in</h2>
        <p className="note" style={{ margin: "0 0 14px" }}>
          Enter the admin key to see website and ads requests in the inbox.
        </p>
        <label htmlFor="key">Admin key</label>
        <input id="key" name="key" type="password" autoComplete="current-password" required />
        <Suspense fallback={null}>
          <KeyError searchParams={searchParams} />
        </Suspense>
        <button className="primary" type="submit" style={{ marginTop: 16 }}>Sign in</button>
      </form>
    </main>
  );
}
