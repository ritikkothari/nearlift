// Generated from the original NearLift prototype. Edit freely.
import type { MarketReport } from "@/features/market-report/schema";
import type { ToolSample } from "@/types/tool";

export const SAMPLE_MARKET_REPORT: ToolSample<MarketReport> = {
  context: {
    "businessType": "Gym / Fitness Studio",
    "city": "Austin, TX",
    "countryName": "United States",
    "currency": "USD",
    "budget": 500
  },
  result: {
    "fit": {
      "score": 72,
      "label": "Good fit, crowded market",
      "summary": "Strong year-round demand for fitness in Austin with big January and late-summer spikes. Competition is heavy from big-box gyms and boutique studios, so a clear niche (heated classes, small groups, first class free) matters more than price.",
      "strengths": [
        "Large health-conscious 25–44 population",
        "Search demand peaks in Jan and Aug–Sep",
        "Boutique and heated classes growing faster than big-box gyms"
      ],
      "risks": [
        "High CPCs on generic 'gym near me' terms",
        "Many $10–25/month budget gyms compete on price",
        "Summer dip in June–July"
      ]
    },
    "audience": {
      "who": "Women and men 25–45 within 5–8 miles, busy professionals and new movers",
      "motivations": [
        "Lose weight / get in shape",
        "Stress relief",
        "Community and accountability"
      ]
    },
    "demand": {
      "months": [
        100,
        78,
        70,
        64,
        62,
        55,
        58,
        72,
        80,
        68,
        60,
        52
      ],
      "peak": "January, then late August–September",
      "note": "Plan bigger budgets from Dec 26 to Jan 31 and again from mid-August; cut back slightly in June–July and early December."
    },
    "keywords": [
      {
        "kw": "gym near me",
        "intent": "High",
        "competition": "High",
        "cpc": "$3–7",
        "trend": "flat",
        "volume": 12100,
        "yoy": 0,
        "threeMonth": 8,
        "months": [
          90,
          70,
          65,
          60,
          58,
          52,
          55,
          68,
          75,
          64,
          58,
          50
        ]
      },
      {
        "kw": "pilates classes austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–5",
        "trend": "up",
        "volume": 1900,
        "yoy": 24,
        "threeMonth": 41,
        "months": [
          70,
          65,
          68,
          72,
          74,
          70,
          72,
          80,
          88,
          90,
          92,
          100
        ]
      },
      {
        "kw": "hot yoga austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 1300,
        "yoy": 15,
        "threeMonth": 22,
        "months": [
          85,
          72,
          70,
          68,
          66,
          60,
          62,
          72,
          80,
          82,
          84,
          100
        ]
      },
      {
        "kw": "infrared sauna near me",
        "intent": "Medium",
        "competition": "Medium",
        "cpc": "$2–6",
        "trend": "up",
        "volume": 2400,
        "yoy": 31,
        "threeMonth": 18,
        "months": [
          100,
          82,
          78,
          70,
          62,
          55,
          52,
          58,
          68,
          78,
          86,
          95
        ]
      },
      {
        "kw": "gym membership deals",
        "intent": "High",
        "competition": "High",
        "cpc": "$3–8",
        "trend": "flat",
        "volume": 880,
        "yoy": -3,
        "threeMonth": 12,
        "months": [
          100,
          70,
          62,
          55,
          50,
          46,
          48,
          60,
          68,
          58,
          62,
          85
        ]
      },
      {
        "kw": "personal trainer austin",
        "intent": "High",
        "competition": "High",
        "cpc": "$4–9",
        "trend": "flat",
        "volume": 1600,
        "yoy": 2,
        "threeMonth": -6,
        "months": [
          100,
          82,
          76,
          72,
          70,
          64,
          62,
          70,
          74,
          68,
          60,
          55
        ]
      },
      {
        "kw": "24 hour gym austin",
        "intent": "Medium",
        "competition": "High",
        "cpc": "$2–5",
        "trend": "down",
        "volume": 720,
        "yoy": -12,
        "threeMonth": -4,
        "months": [
          95,
          82,
          78,
          76,
          74,
          70,
          72,
          80,
          84,
          80,
          76,
          70
        ]
      },
      {
        "kw": "first class free gym",
        "intent": "High",
        "competition": "Low",
        "cpc": "$1–3",
        "trend": "up",
        "volume": 390,
        "yoy": 19,
        "threeMonth": 35,
        "months": [
          100,
          74,
          70,
          64,
          60,
          54,
          56,
          66,
          72,
          68,
          70,
          88
        ]
      },
      {
        "kw": "pilates near me",
        "intent": "High",
        "competition": "High",
        "cpc": "$2–5",
        "trend": "up",
        "volume": 2900,
        "yoy": 18,
        "threeMonth": 20,
        "months": [
          100,
          73,
          78,
          80,
          57,
          51,
          70,
          68,
          86,
          82,
          57,
          67
        ]
      },
      {
        "kw": "reformer pilates austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$3–6",
        "trend": "up",
        "volume": 880,
        "yoy": 27,
        "threeMonth": 33,
        "months": [
          100,
          73,
          70,
          76,
          73,
          53,
          62,
          70,
          97,
          80,
          59,
          72
        ]
      },
      {
        "kw": "heated pilates austin",
        "intent": "High",
        "competition": "Low",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 320,
        "yoy": 44,
        "threeMonth": 38,
        "months": [
          100,
          83,
          94,
          87,
          82,
          54,
          77,
          92,
          94,
          69,
          69,
          54
        ]
      },
      {
        "kw": "yoga studio austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "flat",
        "volume": 1600,
        "yoy": 6,
        "threeMonth": 10,
        "months": [
          100,
          68,
          69,
          67,
          56,
          63,
          51,
          78,
          77,
          75,
          57,
          48
        ]
      },
      {
        "kw": "barre classes austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "flat",
        "volume": 590,
        "yoy": 9,
        "threeMonth": 14,
        "months": [
          100,
          82,
          80,
          59,
          62,
          48,
          64,
          61,
          86,
          58,
          70,
          51
        ]
      },
      {
        "kw": "hiit classes austin",
        "intent": "Medium",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 480,
        "yoy": 12,
        "threeMonth": 16,
        "months": [
          100,
          83,
          75,
          65,
          67,
          65,
          63,
          73,
          79,
          66,
          58,
          54
        ]
      },
      {
        "kw": "spin class austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "down",
        "volume": 720,
        "yoy": -4,
        "threeMonth": 5,
        "months": [
          96,
          94,
          79,
          80,
          76,
          64,
          71,
          79,
          100,
          68,
          62,
          71
        ]
      },
      {
        "kw": "cycling studio austin",
        "intent": "Medium",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "down",
        "volume": 390,
        "yoy": -6,
        "threeMonth": 2,
        "months": [
          100,
          72,
          73,
          60,
          70,
          61,
          51,
          65,
          89,
          80,
          65,
          58
        ]
      },
      {
        "kw": "gyms in austin",
        "intent": "High",
        "competition": "High",
        "cpc": "$3–6",
        "trend": "flat",
        "volume": 2400,
        "yoy": 1,
        "threeMonth": 9,
        "months": [
          100,
          89,
          80,
          77,
          70,
          51,
          53,
          73,
          89,
          64,
          56,
          58
        ]
      },
      {
        "kw": "best gym in austin",
        "intent": "Medium",
        "competition": "High",
        "cpc": "$3–6",
        "trend": "flat",
        "volume": 1300,
        "yoy": 4,
        "threeMonth": 11,
        "months": [
          100,
          80,
          72,
          61,
          62,
          55,
          46,
          72,
          77,
          61,
          69,
          47
        ]
      },
      {
        "kw": "women's gym austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–5",
        "trend": "up",
        "volume": 480,
        "yoy": 16,
        "threeMonth": 12,
        "months": [
          100,
          66,
          67,
          64,
          57,
          54,
          61,
          74,
          85,
          61,
          58,
          61
        ]
      },
      {
        "kw": "gym with sauna austin",
        "intent": "High",
        "competition": "Low",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 390,
        "yoy": 29,
        "threeMonth": 21,
        "months": [
          100,
          86,
          72,
          61,
          68,
          66,
          59,
          77,
          84,
          74,
          62,
          52
        ]
      },
      {
        "kw": "sauna near me",
        "intent": "Medium",
        "competition": "Medium",
        "cpc": "$1–4",
        "trend": "up",
        "volume": 6600,
        "yoy": 22,
        "threeMonth": 15,
        "months": [
          100,
          82,
          76,
          72,
          70,
          54,
          74,
          93,
          87,
          78,
          72,
          54
        ]
      },
      {
        "kw": "red light therapy austin",
        "intent": "Medium",
        "competition": "Medium",
        "cpc": "$2–5",
        "trend": "up",
        "volume": 880,
        "yoy": 35,
        "threeMonth": 24,
        "months": [
          100,
          89,
          89,
          75,
          82,
          74,
          67,
          74,
          98,
          89,
          83,
          54
        ]
      },
      {
        "kw": "weight loss program austin",
        "intent": "High",
        "competition": "High",
        "cpc": "$4–9",
        "trend": "flat",
        "volume": 720,
        "yoy": 8,
        "threeMonth": 18,
        "months": [
          100,
          84,
          74,
          68,
          66,
          60,
          52,
          78,
          91,
          72,
          54,
          53
        ]
      },
      {
        "kw": "fitness classes near me",
        "intent": "High",
        "competition": "High",
        "cpc": "$2–5",
        "trend": "flat",
        "volume": 4400,
        "yoy": 5,
        "threeMonth": 12,
        "months": [
          100,
          83,
          88,
          70,
          65,
          66,
          79,
          72,
          84,
          68,
          83,
          59
        ]
      },
      {
        "kw": "group fitness classes austin",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "flat",
        "volume": 320,
        "yoy": 7,
        "threeMonth": 13,
        "months": [
          100,
          67,
          71,
          73,
          52,
          47,
          54,
          79,
          80,
          62,
          72,
          54
        ]
      },
      {
        "kw": "boutique fitness austin",
        "intent": "Medium",
        "competition": "Low",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 210,
        "yoy": 13,
        "threeMonth": 10,
        "months": [
          100,
          89,
          76,
          74,
          58,
          52,
          67,
          79,
          89,
          78,
          65,
          51
        ]
      },
      {
        "kw": "gym day pass austin",
        "intent": "High",
        "competition": "Low",
        "cpc": "$1–3",
        "trend": "flat",
        "volume": 590,
        "yoy": 10,
        "threeMonth": 6,
        "months": [
          100,
          77,
          81,
          71,
          77,
          58,
          74,
          69,
          86,
          86,
          73,
          57
        ]
      },
      {
        "kw": "cheap gym austin",
        "intent": "Medium",
        "competition": "High",
        "cpc": "$2–4",
        "trend": "flat",
        "volume": 880,
        "yoy": -2,
        "threeMonth": 8,
        "months": [
          100,
          64,
          76,
          63,
          72,
          47,
          56,
          76,
          79,
          63,
          63,
          53
        ]
      },
      {
        "kw": "gym open near me",
        "intent": "High",
        "competition": "High",
        "cpc": "$2–5",
        "trend": "flat",
        "volume": 3600,
        "yoy": 3,
        "threeMonth": 7,
        "months": [
          100,
          81,
          76,
          64,
          72,
          53,
          67,
          66,
          75,
          70,
          59,
          52
        ]
      },
      {
        "kw": "fitness studio near me",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 1900,
        "yoy": 11,
        "threeMonth": 14,
        "months": [
          100,
          80,
          72,
          54,
          52,
          54,
          64,
          69,
          75,
          78,
          64,
          60
        ]
      },
      {
        "kw": "new year gym deals",
        "intent": "High",
        "competition": "Medium",
        "cpc": "$2–6",
        "trend": "flat",
        "volume": 1000,
        "yoy": 6,
        "threeMonth": 180,
        "months": [
          100,
          80,
          66,
          65,
          58,
          56,
          67,
          70,
          84,
          68,
          71,
          69
        ]
      },
      {
        "kw": "gym trial membership",
        "intent": "High",
        "competition": "Low",
        "cpc": "$1–3",
        "trend": "up",
        "volume": 260,
        "yoy": 14,
        "threeMonth": 22,
        "months": [
          100,
          63,
          74,
          73,
          62,
          65,
          48,
          62,
          79,
          63,
          66,
          49
        ]
      },
      {
        "kw": "small group training austin",
        "intent": "High",
        "competition": "Low",
        "cpc": "$3–6",
        "trend": "up",
        "volume": 170,
        "yoy": 18,
        "threeMonth": 15,
        "months": [
          100,
          88,
          73,
          58,
          67,
          62,
          62,
          65,
          76,
          66,
          58,
          47
        ]
      },
      {
        "kw": "strength training classes austin",
        "intent": "Medium",
        "competition": "Low",
        "cpc": "$2–4",
        "trend": "up",
        "volume": 210,
        "yoy": 21,
        "threeMonth": 17,
        "months": [
          100,
          95,
          86,
          86,
          64,
          75,
          77,
          87,
          92,
          71,
          80,
          73
        ]
      },
      {
        "kw": "infrared sauna workout",
        "intent": "Medium",
        "competition": "Low",
        "cpc": "$1–3",
        "trend": "up",
        "volume": 320,
        "yoy": 38,
        "threeMonth": 26,
        "months": [
          100,
          74,
          69,
          86,
          63,
          71,
          60,
          85,
          86,
          74,
          60,
          62
        ]
      }
    ],
    "negatives": [
      "free workout videos",
      "jobs",
      "careers",
      "login",
      "cancel membership",
      "home gym equipment",
      "youtube",
      "crossfit games"
    ],
    "competitors": [
      {
        "name": "Big-box budget gyms (e.g. national chains)",
        "type": "Price leader",
        "angle": "Low monthly price, open 24/7",
        "how": "Compete on experience and coaching, not price"
      },
      {
        "name": "Boutique studios (pilates, cycling, HIIT)",
        "type": "Premium niche",
        "angle": "Classes, community, instructors",
        "how": "Offer a cheaper intro pack and flexible schedule"
      },
      {
        "name": "Heated / hot yoga studios",
        "type": "Direct niche",
        "angle": "Heat, detox, flexibility",
        "how": "Highlight shorter sessions and variety"
      },
      {
        "name": "Apps and at-home workouts",
        "type": "Substitute",
        "angle": "Cheap and convenient",
        "how": "Sell accountability and real results"
      }
    ],
    "ads": {
      "google": [
        "Your First Class Is Free – Austin",
        "Heated Pilates & Sauna Workouts",
        "No Long Contracts. Book Today"
      ],
      "meta": [
        "New year, new routine: try a 40-minute heated class free this week.",
        "Busy schedule? Workouts that fit in your lunch break.",
        "Join Austin locals who never miss a Monday."
      ],
      "offers": [
        "First class free",
        "$1 first week",
        "New Year: no joining fee"
      ]
    },
    "budgetSplit": {
      "google": 60,
      "meta": 40,
      "why": "Google catches people already searching to join; Meta builds awareness and fills the free-class offer."
    },
    "adGroups": [
      {
        "name": "Gym Near Me",
        "keywords": [
          "gym near me",
          "gyms in austin",
          "gym open near me",
          "best gym in austin",
          "gym membership deals"
        ]
      },
      {
        "name": "Pilates & Yoga",
        "keywords": [
          "pilates classes austin",
          "pilates near me",
          "reformer pilates austin",
          "heated pilates austin",
          "hot yoga austin",
          "yoga studio austin"
        ]
      },
      {
        "name": "Sauna & Recovery",
        "keywords": [
          "infrared sauna near me",
          "sauna near me",
          "gym with sauna austin",
          "infrared sauna workout",
          "red light therapy austin"
        ]
      },
      {
        "name": "Offers & Trials",
        "keywords": [
          "first class free gym",
          "gym trial membership",
          "gym day pass austin",
          "new year gym deals"
        ]
      }
    ],
    "rsa": {
      "headlines": [
        "Your First Class Is Free",
        "Heated Pilates in Austin",
        "Infrared Sauna Workouts",
        "No Long-Term Contracts",
        "Book Your Class Today",
        "40-Minute Full-Body Workouts",
        "Small Classes, Real Coaching",
        "Open Early and Late",
        "New Members Welcome",
        "Burn More in Less Time",
        "Austin's Heated Workouts",
        "Try It Free This Week",
        "Flexible Class Schedule",
        "Friendly, Expert Trainers",
        "Join Our Fitness Community"
      ],
      "descriptions": [
        "Heated pilates, yoga and sauna workouts in Austin. Book your free first class today.",
        "Short, effective classes that fit your schedule. No long-term contract required.",
        "Small groups and expert coaching so you see results faster. New members welcome.",
        "Open early and late, 7 days a week. Claim your free class and find your routine."
      ]
    },
    "plan": [
      "Launch a Google Search campaign on 5–8 high-intent keywords with the negatives above.",
      "Run one Meta lead-form ad with a 'first class free' offer to women and men 25–45 within 6 miles.",
      "Prepare a New Year offer now and raise budget 30–50% from Dec 26.",
      "Check search terms weekly and add new negatives.",
      "Track calls and form leads before judging results."
    ]
  },
};
