import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ROUTES } from "@/constants/routes";
import { logoutAdmin } from "@/features/admin/actions";
import { setLeadStatus } from "@/features/lead-requests/actions";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/features/lead-requests/schema";
import { listLeads } from "@/features/lead-requests/store";
import { isAdmin } from "@/lib/server/admin-session";

const STATUS_TONE: Record<LeadStatus, BadgeTone> = { New: "brand", Contacted: "warning", Done: "success" };
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

function leadDetails(lead: Lead): Array<[string, string]> {
  const common: Array<[string, string]> = [
    ["Contact", [lead.name, lead.email, lead.phone].filter(Boolean).join(" · ")],
    ["Business", [lead.businessType, lead.location].filter(Boolean).join(" · ") || "–"],
  ];
  const specific: Array<[string, string]> =
    lead.kind === "website"
      ? [
          ["Needs", lead.needs.join(", ") || "–"],
          ["Domain / timeline", `${lead.ownsDomain} · ${lead.timeline}`],
          ["Current site", lead.currentSite || "–"],
          ["Budget", lead.budgetRange || "–"],
          ["References", lead.references || "–"],
        ]
      : [
          ["Ads", lead.adTypes.join(", ") || "–"],
          ["Goal / experience", `${lead.goal} · ${lead.experience}`],
          ["Ad budget", lead.adBudget || "–"],
          ["Website", lead.website || "–"],
          ["Start", lead.startWhen],
        ];
  return [...common, ...specific, ["Notes", lead.notes || "–"]];
}

async function Inbox() {
  if (!(await isAdmin())) redirect(ROUTES.admin);
  const leads = await listLeads();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-medium">Requests inbox</h1>
          <p className="mt-1 text-muted">
            {leads.length} {leads.length === 1 ? "request" : "requests"}
          </p>
        </div>
        <form action={logoutAdmin}>
          <Button type="submit" variant="secondary" size="sm">
            Sign out
          </Button>
        </form>
      </div>

      {leads.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed border-line-strong p-10 text-center text-muted">
          No requests yet. New website and ads requests will appear here.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {leads.map((lead) => (
            <li key={lead.id} className="rounded-lg border border-line p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="mr-2 font-sans text-lg font-semibold">{lead.businessName}</h2>
                <Badge>{lead.kind === "website" ? "Website" : "Ads setup"}</Badge>
                <Badge>{lead.id}</Badge>
                <Badge tone={STATUS_TONE[lead.status]}>{lead.status}</Badge>
                <span className="ml-auto text-sm text-muted">{dateFormat.format(new Date(lead.createdAt))}</span>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
                {leadDetails(lead).map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-muted">{label}</dt>
                    <dd className="whitespace-pre-line break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {LEAD_STATUSES.map((status) => (
                  <form key={status} action={setLeadStatus}>
                    <input type="hidden" name="id" value={lead.id} />
                    <input type="hidden" name="status" value={status} />
                    <Button type="submit" variant="secondary" size="sm" disabled={lead.status === status}>
                      Mark {status.toLowerCase()}
                    </Button>
                  </form>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function InboxPage() {
  return (
    <Suspense
      fallback={
        <p className="flex items-center gap-2 text-muted">
          <Spinner /> Loading requests…
        </p>
      }
    >
      <Inbox />
    </Suspense>
  );
}
