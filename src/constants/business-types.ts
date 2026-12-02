/** Options for the "Business type" select, grouped as in the original design. */
export const BUSINESS_TYPE_GROUPS: ReadonlyArray<{ label: string; options: readonly string[] }> = [
  { label: "Health & fitness", options: ["Gym / Fitness Studio", "Yoga / Pilates Studio", "Med Spa"] },
  { label: "Beauty & health", options: ["Hair / Nail Salon", "Dentist", "Chiropractor"] },
  { label: "Food & trades", options: ["Restaurant / Café", "Bakery", "Plumber", "HVAC"] },
  { label: "Home & auto", options: ["Roofing", "House Cleaning", "Landscaping", "Auto Repair"] },
  { label: "Services", options: ["Real Estate Agent", "Pet Grooming", "Tutoring", "Photographer"] },
];

export const OTHER_BUSINESS_TYPE = "other";
export const DEFAULT_BUSINESS_TYPE = "Gym / Fitness Studio";

/** Scrolling marquee on the home page. */
export const MARQUEE_BUSINESS_TYPES: readonly string[] = [
  "Restaurant / Café",
  "Gym / Fitness Studio",
  "Hair / Nail Salon",
  "Bakery",
  "Dentist",
  "Plumber",
  "Pet Grooming",
  "Yoga / Pilates Studio",
  "Photographer",
  "Auto Repair",
  "Tutoring",
  "Landscaping",
  "Real Estate Agent",
  "House Cleaning",
];
