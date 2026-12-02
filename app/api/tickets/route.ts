import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { getAll } from "@/lib/tickets";

// Admin inbox: every visitor's requests.
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ code: "not_granted" }, { status: 403 });
  const all = await getAll();
  return NextResponse.json({ docs: Object.entries(all).map(([id, data]) => ({ id, data })) });
}
