import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { getDoc, validId, writeDoc, type TicketDoc } from "@/lib/tickets";

// A visitor can read and write only their own document (id === their uid).
// The admin can read and update any document.

type Ctx = RouteContext<"/api/tickets/[id]">;

const MAX_REQUESTS = 20;
const MAX_BODY = 50_000;

async function allowed(req: Request, id: string) {
  if (!validId(id)) return false;
  const uid = new URL(req.url).searchParams.get("uid");
  return uid === id || (await isAdmin());
}

async function readBody(req: Request): Promise<TicketDoc | null> {
  const text = await req.text();
  if (text.length > MAX_BODY) return null;
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) return null;
    if (body.requests !== undefined && !Array.isArray(body.requests)) return null;
    if (Array.isArray(body.requests)) body.requests = body.requests.slice(-MAX_REQUESTS);
    return body;
  } catch {
    return null;
  }
}

const denied = () => NextResponse.json({ code: "not_granted" }, { status: 403 });
const bad = () => NextResponse.json({ code: "bad_request" }, { status: 400 });

export async function GET(req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  if (!(await allowed(req, id))) return denied();
  const doc = await getDoc(id);
  return doc ? NextResponse.json({ data: doc }) : NextResponse.json({ code: "not_found" }, { status: 404 });
}

export async function PUT(req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  if (!(await allowed(req, id))) return denied();
  const body = await readBody(req);
  if (!body) return bad();
  await writeDoc(id, () => body);
  return NextResponse.json({ ok: true });
}

// Status changes from the inbox ("Mark Contacted" / "Mark Done"): admin only.
export async function PATCH(req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  if (!validId(id) || !(await isAdmin())) return denied();
  const body = await readBody(req);
  if (!body) return bad();
  await writeDoc(id, (prev) => ({ ...(prev ?? {}), ...body }));
  return NextResponse.json({ ok: true });
}
