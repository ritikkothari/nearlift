// Generated from the original NearLift prototype. Edit freely.
import type { MarketingPlan } from "@/features/marketing-plan/schema";
import type { ToolSample } from "@/types/tool";

export const SAMPLE_MARKETING_PLAN: ToolSample<MarketingPlan> = {
  context: {
    "businessType": "Gym / Fitness Studio",
    "city": "Austin, TX",
    "countryName": "United States",
    "currency": "USD",
    "budget": 500
  },
  result: {
    "summary": "Use late November and December to build an audience with Black Friday and holiday offers, then pre-sell New Year memberships before January demand peaks.",
    "split": {
      "google": 45,
      "facebook": 25,
      "instagram": 30
    },
    "weeks": [
      {
        "dates": "Week 1",
        "theme": "Black Friday Intro Offer",
        "goal": "Get first trial sign-ups",
        "budget": 150,
        "google": [
          "Launch a Search campaign on 5–8 high-intent keywords like 'gym near me' and 'pilates classes austin'",
          "Add an ad headline: 'Black Friday: First Month $19'",
          "Add negative keywords for jobs, free videos and logins"
        ],
        "facebook": [
          "Run a lead-form ad with the Black Friday offer to adults 25–45 within 6 miles",
          "Post the offer in local Austin community groups (follow group rules)"
        ],
        "instagram": {
          "ads": [
            "Run a reel ad of the studio tour with the Black Friday offer to people 25–45 nearby"
          ],
          "posts": [
            "Carousel: 'What a 40-minute class looks like', 4 slides"
          ],
          "reels": [
            "15-second studio tour with upbeat music and the offer on screen"
          ],
          "stories": [
            "Countdown sticker to Black Friday",
            "Poll: 'Morning or evening workouts?'"
          ],
          "hashtags": [
            "#austinfitness",
            "#atxgym",
            "#blackfridaydeals"
          ]
        },
        "check": "Cost per lead and number of trial sign-ups"
      },
      {
        "dates": "Week 2",
        "theme": "Holiday Gift Memberships",
        "goal": "Sell gift cards and class packs",
        "budget": 110,
        "google": [
          "Add 'fitness gift card austin' and 'gym gift membership' keywords",
          "Pause any keyword with clicks but no leads"
        ],
        "facebook": [
          "Retarget people who engaged with Week 1 ads with a gift card offer",
          "Boost your best-performing Week 1 post to a local audience"
        ],
        "instagram": {
          "ads": [
            "Story ad promoting gift memberships with a Shop Now button"
          ],
          "posts": [
            "Gift guide post: 'For the friend who has everything'"
          ],
          "reels": [
            "Member unwrapping a gift membership"
          ],
          "stories": [
            "Link sticker to buy gift cards",
            "Behind-the-scenes of a class"
          ],
          "hashtags": [
            "#giftideas",
            "#austintx",
            "#fitnessgift"
          ]
        },
        "check": "Gift card sales and return on ad spend"
      },
      {
        "dates": "Week 3",
        "theme": "Beat the Holiday Slump",
        "goal": "Keep members active and collect reviews",
        "budget": 90,
        "google": [
          "Lower bids 15–20% while demand dips",
          "Add sitelinks for class schedule and pricing"
        ],
        "facebook": [
          "Short video ad: '3 quick workouts for busy December days'",
          "Ask happy members to leave Google reviews"
        ],
        "instagram": {
          "ads": [
            "Keep a small always-on reel ad running to a lookalike audience of your followers"
          ],
          "posts": [
            "Member spotlight with a short quote"
          ],
          "reels": [
            "Instructor tip: '5-minute desk stretch'"
          ],
          "stories": [
            "Share member stories and reviews",
            "Q&A box: 'Ask our trainers anything'"
          ],
          "hashtags": [
            "#healthyholidays",
            "#atxwellness",
            "#workoutmotivation"
          ]
        },
        "check": "Engagement rate and number of new reviews"
      },
      {
        "dates": "Week 4",
        "theme": "New Year Pre-Sale",
        "goal": "Pre-sell January memberships",
        "budget": 150,
        "google": [
          "Add 'new year gym deals' and 'gym membership january' keywords",
          "Raise budget 30% from Dec 26 for the January peak"
        ],
        "facebook": [
          "Launch a 'New Year, No Joining Fee' lead ad",
          "Retarget everyone who visited your website in the last 30 days"
        ],
        "instagram": {
          "ads": [
            "Story and reel ads for the New Year pre-sale with a countdown"
          ],
          "posts": [
            "Announcement post for the New Year offer"
          ],
          "reels": [
            "Transformation-style reel: 'Your 2027 starts here'"
          ],
          "stories": [
            "Countdown sticker to January 1",
            "Early-bird link sticker"
          ],
          "hashtags": [
            "#newyearnewme",
            "#austinfitness",
            "#fitnessgoals"
          ]
        },
        "check": "Pre-sale sign-ups and cost per sign-up"
      }
    ],
    "tips": [
      "Post on Instagram at least 3 times a week, with 2 reels.",
      "Reply to every comment and DM within a few hours.",
      "Use the same offer across Google, Facebook and Instagram each week so the message is consistent."
    ]
  },
};
