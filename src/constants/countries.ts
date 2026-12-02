export interface Country {
  /** ISO 3166-1 alpha-2 */
  code: string;
  name: string;
  /** ISO 4217 */
  currency: string;
  /** Typical starting monthly ad budget, shown as the input placeholder */
  suggestedBudget: number;
}

export const DEFAULT_COUNTRY_CODE = "US";

export const COUNTRIES = [
  {
    "code": "US",
    "name": "United States",
    "currency": "USD",
    "suggestedBudget": 500
  },
  {
    "code": "CA",
    "name": "Canada",
    "currency": "CAD",
    "suggestedBudget": 700
  },
  {
    "code": "GB",
    "name": "United Kingdom",
    "currency": "GBP",
    "suggestedBudget": 400
  },
  {
    "code": "IE",
    "name": "Ireland",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "AU",
    "name": "Australia",
    "currency": "AUD",
    "suggestedBudget": 750
  },
  {
    "code": "NZ",
    "name": "New Zealand",
    "currency": "NZD",
    "suggestedBudget": 800
  },
  {
    "code": "IN",
    "name": "India",
    "currency": "INR",
    "suggestedBudget": 25000
  },
  {
    "code": "PK",
    "name": "Pakistan",
    "currency": "PKR",
    "suggestedBudget": 60000
  },
  {
    "code": "BD",
    "name": "Bangladesh",
    "currency": "BDT",
    "suggestedBudget": 30000
  },
  {
    "code": "LK",
    "name": "Sri Lanka",
    "currency": "LKR",
    "suggestedBudget": 75000
  },
  {
    "code": "NP",
    "name": "Nepal",
    "currency": "NPR",
    "suggestedBudget": 35000
  },
  {
    "code": "AE",
    "name": "United Arab Emirates",
    "currency": "AED",
    "suggestedBudget": 2000
  },
  {
    "code": "SA",
    "name": "Saudi Arabia",
    "currency": "SAR",
    "suggestedBudget": 2000
  },
  {
    "code": "QA",
    "name": "Qatar",
    "currency": "QAR",
    "suggestedBudget": 2000
  },
  {
    "code": "KW",
    "name": "Kuwait",
    "currency": "KWD",
    "suggestedBudget": 150
  },
  {
    "code": "SG",
    "name": "Singapore",
    "currency": "SGD",
    "suggestedBudget": 700
  },
  {
    "code": "MY",
    "name": "Malaysia",
    "currency": "MYR",
    "suggestedBudget": 2000
  },
  {
    "code": "PH",
    "name": "Philippines",
    "currency": "PHP",
    "suggestedBudget": 25000
  },
  {
    "code": "ID",
    "name": "Indonesia",
    "currency": "IDR",
    "suggestedBudget": 7000000
  },
  {
    "code": "TH",
    "name": "Thailand",
    "currency": "THB",
    "suggestedBudget": 15000
  },
  {
    "code": "VN",
    "name": "Vietnam",
    "currency": "VND",
    "suggestedBudget": 10000000
  },
  {
    "code": "JP",
    "name": "Japan",
    "currency": "JPY",
    "suggestedBudget": 70000
  },
  {
    "code": "KR",
    "name": "South Korea",
    "currency": "KRW",
    "suggestedBudget": 650000
  },
  {
    "code": "HK",
    "name": "Hong Kong",
    "currency": "HKD",
    "suggestedBudget": 4000
  },
  {
    "code": "DE",
    "name": "Germany",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "FR",
    "name": "France",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "ES",
    "name": "Spain",
    "currency": "EUR",
    "suggestedBudget": 400
  },
  {
    "code": "IT",
    "name": "Italy",
    "currency": "EUR",
    "suggestedBudget": 400
  },
  {
    "code": "NL",
    "name": "Netherlands",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "BE",
    "name": "Belgium",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "PT",
    "name": "Portugal",
    "currency": "EUR",
    "suggestedBudget": 350
  },
  {
    "code": "AT",
    "name": "Austria",
    "currency": "EUR",
    "suggestedBudget": 450
  },
  {
    "code": "CH",
    "name": "Switzerland",
    "currency": "CHF",
    "suggestedBudget": 500
  },
  {
    "code": "SE",
    "name": "Sweden",
    "currency": "SEK",
    "suggestedBudget": 5000
  },
  {
    "code": "NO",
    "name": "Norway",
    "currency": "NOK",
    "suggestedBudget": 5000
  },
  {
    "code": "DK",
    "name": "Denmark",
    "currency": "DKK",
    "suggestedBudget": 3500
  },
  {
    "code": "PL",
    "name": "Poland",
    "currency": "PLN",
    "suggestedBudget": 1800
  },
  {
    "code": "TR",
    "name": "Türkiye",
    "currency": "TRY",
    "suggestedBudget": 15000
  },
  {
    "code": "ZA",
    "name": "South Africa",
    "currency": "ZAR",
    "suggestedBudget": 8000
  },
  {
    "code": "NG",
    "name": "Nigeria",
    "currency": "NGN",
    "suggestedBudget": 500000
  },
  {
    "code": "KE",
    "name": "Kenya",
    "currency": "KES",
    "suggestedBudget": 50000
  },
  {
    "code": "EG",
    "name": "Egypt",
    "currency": "EGP",
    "suggestedBudget": 15000
  },
  {
    "code": "BR",
    "name": "Brazil",
    "currency": "BRL",
    "suggestedBudget": 2500
  },
  {
    "code": "MX",
    "name": "Mexico",
    "currency": "MXN",
    "suggestedBudget": 8000
  },
  {
    "code": "AR",
    "name": "Argentina",
    "currency": "ARS",
    "suggestedBudget": 400000
  },
  {
    "code": "CL",
    "name": "Chile",
    "currency": "CLP",
    "suggestedBudget": 400000
  },
  {
    "code": "CO",
    "name": "Colombia",
    "currency": "COP",
    "suggestedBudget": 1500000
  }
] as const satisfies readonly Country[];

export type CountryCode = (typeof COUNTRIES)[number]["code"];

export const COUNTRY_CODES = COUNTRIES.map((c) => c.code) as [CountryCode, ...CountryCode[]];

export const COUNTRIES_BY_NAME = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name));

export const CURRENCIES = [...new Set(COUNTRIES.map((c) => c.currency))].sort();

export function getCountry(code: string): Country | undefined {
  return COUNTRIES.find((c) => c.code === code);
}

/** Time zones that map to a country, used to preselect the visitor's country. */
export const TIMEZONE_COUNTRY: Record<string, CountryCode> = {
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Karachi": "PK", "Asia/Dhaka": "BD",
  "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Singapore": "SG", "Asia/Manila": "PH",
  "Asia/Jakarta": "ID", "Asia/Bangkok": "TH", "Asia/Tokyo": "JP", "Asia/Seoul": "KR",
  "Asia/Hong_Kong": "HK", "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Berlin": "DE",
  "Europe/Paris": "FR", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL",
  "Africa/Johannesburg": "ZA", "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Cairo": "EG",
  "America/Sao_Paulo": "BR", "America/Mexico_City": "MX", "America/Toronto": "CA", "America/Vancouver": "CA",
};
