import { promises as fs } from "node:fs";
import path from "node:path";

// Website and ads setup requests, stored one document per visitor:
//   { [visitorId]: { requests: Ticket[], updatedAt } }
//
// This is a JSON file so the project runs with no setup. It works for local
// development and for a single long-running server. On serverless hosting
// (e.g. Vercel) the file system is not persistent: swap these two functions
// for a real database before launching.

export type TicketDoc = { requests?: Record<string, unknown>[]; updatedAt?: string; [k: string]: unknown };

const FILE = path.join(process.cwd(), ".data", "tickets.json");

let queue: Promise<unknown> = Promise.resolve();

async function readAll(): Promise<Record<string, TicketDoc>> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function getAll() {
  return readAll();
}

export async function getDoc(id: string) {
  return (await readAll())[id] ?? null;
}

/** Serialised read-modify-write so concurrent requests don't clobber each other. */
export function writeDoc(id: string, fn: (prev: TicketDoc | null) => TicketDoc) {
  const run = queue.then(async () => {
    const all = await readAll();
    all[id] = fn(all[id] ?? null);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  });
  queue = run.catch(() => {});
  return run;
}

export const validId = (id: string) => /^[A-Za-z0-9-]{8,64}$/.test(id);
