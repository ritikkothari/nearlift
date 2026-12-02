import { ROUTES } from "../routes";

/** Copy for the three free AI tool pages. */
export const TOOL_PAGES = {
  marketReport: {
    eyebrow: "Free market report",
    title: "Is your local market worth it?",
    description:
      "Tell us your business, city and budget. In under a minute you'll see who your local customers are, who you're up against and exactly what to do first.",
    submitLabel: "Analyze my market",
    secondaryLabel: "Build a 4-week plan",
    sampleLabel: "See a sample",
    loading: "Analyzing your market…",
    planLoading: "Building your 4-week plan…",
    trustPoints: ["Free report, no sign-up needed", "Ready in under a minute"],
    highlightsTitle: "What's in your market report",
    highlights: [
      { title: "Market fit score", description: "A 0–100 score with what's working in your favor and what to watch out for." },
      { title: "Seasonal demand", description: "Your busiest and quietest months, so you know when to spend more or less." },
      { title: "35 local keywords", description: "Search volume, trend, intent, competition and cost-per-click estimates." },
      { title: "Competitors & budget split", description: "Who you're up against, how to beat them and how to split Google vs Meta." },
      { title: "Ready-to-launch campaign", description: "Ad groups, 15 headlines and 4 descriptions for Google responsive search ads." },
      { title: "4-week plan", description: "Week-by-week tasks for Google, Facebook and Instagram, timed to local holidays." },
    ],
  },
  instagramPlan: {
    eyebrow: "Free Instagram plan",
    title: "Grow on Instagram.",
    description:
      "No ads, no budget. Get a simple 4-week plan of what to post, ready-made captions and free ways to get noticed nearby.",
    submitLabel: "Build my Instagram plan",
    sampleLabel: "See a sample",
    loading: "Building your Instagram plan…",
    heroChips: ["Reels", "Captions", "Local tags"],
    highlightsTitle: "What's in your Instagram plan",
    highlights: [
      { title: "Profile setup", description: "Bio, highlights and link tips that turn profile visits into customers." },
      { title: "Content pillars", description: "Three themes to post about, with examples for your business." },
      { title: "4 weeks of content", description: "Reels, posts, stories and daily engagement tasks, timed to local events." },
      { title: "Ready-to-post captions", description: "Five captions with calls to action you can copy in one click." },
    ],
  },
  offlineMarketing: {
    eyebrow: "Free offline ideas",
    title: "Win customers offline, too.",
    description:
      "Simple ideas to bring in local customers: partnerships, events, flyers and referrals, plus flyer text ready to print. No budget? Switch on Zero budget.",
    submitLabel: "Get offline ideas",
    sampleLabel: "See a sample",
    loading: "Finding offline ideas…",
    heroChips: ["Flyers", "Events", "Referrals"],
    highlightsTitle: "What you'll get",
    highlights: [
      { title: "8 ranked ideas", description: "Partnerships, events, flyers and referrals, with cost, effort and impact." },
      { title: "Step-by-step how-tos", description: "Three simple steps for each idea and the best time to do it." },
      { title: "Printable flyer text", description: "Headline, benefits and offer, ready to print or share." },
      { title: "Zero-budget mode", description: "Only free tactics, for when every dollar counts." },
    ],
  },
} as const;

export const BUSINESS_FORM = {
  businessType: "Business type",
  otherBusinessType: "Your business type",
  otherBusinessPlaceholder: "e.g. Florist",
  country: "Country",
  city: "City or area",
  cityPlaceholder: "Your city or neighborhood",
  budget: "Monthly ad budget",
  currency: "Currency",
  zeroBudget: "Zero budget · show only free ideas",
  moreDetails: "Add more details (optional, gives better results)",
  differentiator: "What makes you different?",
  differentiatorPlaceholder: "e.g. Family-run, open late, free first class",
  competitors: "Competitors you know",
  competitorsPlaceholder: "e.g. Names of nearby businesses",
} as const;

export const AI_DISCLAIMER =
  "NearLift provides AI-generated estimates based on general market knowledge, not live search or ad data. Before you spend, verify keywords in Google Keyword Planner and check competitors on Google Maps and the Meta Ad Library.";

export const SAMPLE_BADGE = "Sample";

export const REPORT_COPY = {
  previewEyebrow: "Free preview",
  unlockTitle: "Unlock the full report",
  unlockDescription: "All 35 keywords, competitors, budget split and a ready-to-launch Google Ads campaign.",
  unlockCta: "Get the full report",
  demoUnlockCta: "Preview full report (demo)",
  lockedLabel: "Included in the full report",
  downloadKeywords: "Download keywords (CSV)",
  sections: {
    fit: "Market fit",
    strengths: "Working in your favor",
    risks: "Watch out for",
    audience: "Who to target",
    budgetSplit: "Budget split",
    demand: "Seasonal demand",
    keywords: "Keywords worth bidding on",
    negatives: "Negative keywords to add",
    competitors: "Competitive landscape",
    adGroups: "Ad groups",
    headlines: "Headlines",
    descriptions: "Descriptions",
    adIdeas: "Ad ideas",
    plan: "Your plan for this month",
    checklist: "Launch readiness",
  },
  keywordColumns: ["Keyword", "Monthly searches", "Trend", "Intent", "Competition", "Est. CPC"],
  nextStep: { label: "Want us to launch this for you? First month free.", href: ROUTES.adsSetup },
} as const;

export const PLAN_COPY = {
  title: "Your 4-week marketing plan",
  split: "Ad budget split",
  tips: "Tips for the month",
  channels: { google: "Google Ads", facebook: "Facebook", instagram: "Instagram" },
  instagramParts: { ads: "Ads", posts: "Posts", reels: "Reels", stories: "Stories", hashtags: "Hashtags" },
  check: "Check at week's end",
} as const;

export const INSTAGRAM_COPY = {
  profile: "Set up your profile",
  pillars: "Your content pillars",
  bestTimes: "Best times to post",
  weeks: "Your 4 weeks",
  captions: "Ready-to-post captions",
  local: "Free ways to reach people nearby",
  copyCaptions: "Copy all captions",
  copied: "Copied",
  parts: { reels: "Reels", posts: "Post", stories: "Stories", engage: "Engage", hashtags: "Hashtags" },
} as const;

export const OFFLINE_COPY = {
  ideas: "Ideas, best first",
  flyer: "Your flyer, ready to print",
  connect: "Track offline results online",
  cost: "Cost",
  effort: "Effort",
  impact: "Impact",
  bestTime: "Best time",
  print: "Print flyer",
} as const;
