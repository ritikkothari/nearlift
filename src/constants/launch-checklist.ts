export interface ChecklistItem {
  title: string;
  detail: string;
}

/** Shown in the market report as "Launch readiness". */
export const LAUNCH_CHECKLIST: readonly ChecklistItem[] = [
  {
    "title": "Google Business Profile",
    "detail": "Claimed, verified, with hours, photos and categories"
  },
  {
    "title": "At least 10 Google reviews",
    "detail": "Ask your first customers, friends and early members"
  },
  {
    "title": "A landing page with one clear offer",
    "detail": "Plus a big call or booking button"
  },
  {
    "title": "Conversion tracking",
    "detail": "Google Ads conversion tag and Meta Pixel installed"
  },
  {
    "title": "Instagram profile ready",
    "detail": "Bio, link, location and at least 9 posts"
  },
  {
    "title": "Facebook page complete",
    "detail": "Hours, contact details and a cover photo"
  },
  {
    "title": "A first offer people want",
    "detail": "For example a free first visit or an intro price"
  },
  {
    "title": "Real photos and short videos",
    "detail": "Your space, team and product, no stock photos"
  },
  {
    "title": "A plan to reply to leads within 1 hour",
    "detail": "Calls, forms, WhatsApp and DMs"
  },
  {
    "title": "Budget for 3 months of testing",
    "detail": "Ads take a few weeks to find what works"
  }
];
