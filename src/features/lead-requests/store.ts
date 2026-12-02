import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { serverEnv } from "@/lib/server/env";
import type { Lead, LeadStatus } from "./schema";

// Leads are stored in a JSON file so the project runs with zero setup.
// That works locally and on a single long-running server. On serverless hosts
// (Vercel, Netlify) the file system isn't persistent: set LEADS_WEBHOOK_URL so
// every lead is also forwarded (Zapier, Make, Slack, a CRM…), and move this
// store to a database before launch. The functions below are the only API.

const DATA_FILE = path.join(process.cwd(), ".data", "leads.json");
const MAX_LEADS = 5_000;

let writeQueue: Promise<unknown> = Promise.resolve();

async function readLeads(): Promise<Lead[]> {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as Lead[];
  } catch {
    return [];
  }
}

/** Serialised read-modify-write so concurrent requests can't clobber each other. */
function mutate(fn: (leads: Lead[]) => Lead[]): Promise<void> {
  const run = writeQueue.then(async () => {
    const next = fn(await readLeads()).slice(-MAX_LEADS);
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(next, null, 2));
  });
  writeQueue = run.catch(() => {});
  return run;
}

export async function listLeads(): Promise<Lead[]> {
  return (await readLeads()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveLead(lead: Lead): Promise<void> {
  const results = await Promise.allSettled([mutate((leads) => [...leads, lead]), forwardLead(lead)]);
  // Succeed if at least one destination accepted the lead.
  if (results.every((r) => r.status === "rejected")) {
    throw new Error("Lead could not be stored or forwarded");
  }
  results.forEach((r) => r.status === "rejected" && console.error("[leads]", r.reason));
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  await mutate((leads) => leads.map((lead) => (lead.id === id ? { ...lead, status } : lead)));
}

async function forwardLead(lead: Lead): Promise<void> {
  const webhook = serverEnv().LEADS_WEBHOOK_URL;
  if (!webhook) return;
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) throw new Error(`Lead webhook returned ${res.status}`);
}
