import { NextResponse } from "next/server";
import { ADMIN_COOKIE, hashKey, isAdmin, keyMatches } from "@/lib/admin";

export async function GET() {
  return NextResponse.json({ admin: await isAdmin() });
}

// Sign in: { key } -> sets the admin cookie.
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const key = String(form?.get("key") ?? "");
  if (!keyMatches(key)) {
    return NextResponse.redirect(new URL("/admin?error=1", req.url), 303);
  }
  const res = NextResponse.redirect(new URL("/#website", req.url), 303);
  res.cookies.set(ADMIN_COOKIE, hashKey(key), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

// Sign out.
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
