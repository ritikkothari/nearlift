/** User-facing validation and error messages. */
export const VALIDATION = {
  businessType: "Please choose or type your business type.",
  city: "Please enter a city or area.",
  country: "Please choose a country.",
  budgetMin: "Budget can't be negative.",
  budgetRequired: "Enter a monthly ad budget above zero for ad plans.",
  name: "Please add your name.",
  email: "Please enter a valid email address.",
  businessName: "Please add your business name.",
  consent: "Please agree so we can contact you about your request.",
} as const;

export const ERRORS = {
  generic: "Something went wrong. Please try again.",
  rateLimited: "Too many requests right now. Please wait a minute and try again.",
  aiUnavailable: "Live analysis isn't available right now. Try the sample instead.",
  aiRefused: "We couldn't complete this one. Try rewording your business details.",
  aiIncomplete: "The answer came back incomplete. Please try again.",
  requestFailed: "We couldn't send your request. Please try again in a moment.",
} as const;
