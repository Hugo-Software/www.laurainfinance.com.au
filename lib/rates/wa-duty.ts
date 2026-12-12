export interface DutyBracket {
  min: number;
  max: number;
  base: number;
  ratePer100: number;
}

export interface FirstHomeRate {
  effectiveFrom: string;
  home: { nilTo: number; upTo: number; ratePer100: number };
  land: { nilTo: number; upTo: number; ratePer100: number };
  sourceUrl: string;
  lastVerified: string;
}

export interface ResidenceConcession {
  effectiveFrom: string;
  maxValue: number;
  brackets: DutyBracket[];
  sourceUrl: string;
  lastVerified: string;
}

/** General transfer duty rates (WA) */
export const WA_GENERAL_DUTY: DutyBracket[] = [
  { min: 0, max: 120000, base: 0, ratePer100: 1.90 },
  { min: 120001, max: 150000, base: 2280, ratePer100: 2.85 },
  { min: 150001, max: 360000, base: 3135, ratePer100: 3.80 },
  { min: 360001, max: 725000, base: 11115, ratePer100: 4.75 },
  { min: 725001, max: Infinity, base: 28453, ratePer100: 5.15 },
];

/** First home owner rate — agreements on or after 7 May 2026 */
export const WA_FIRST_HOME_OWNER_RATE: FirstHomeRate[] = [
  {
    effectiveFrom: '2026-05-07',
    home: { nilTo: 600_000, upTo: 800_000, ratePer100: 16.15 },
    land: { nilTo: 450_000, upTo: 550_000, ratePer100: 20.14 },
    sourceUrl:
      'https://www.wa.gov.au/government/publications/duties-fact-sheet-first-home-owner-rate',
    lastVerified: '2026-11-20',
  },
];

/** Residential concession (owner-occupier, home only, ≤ $200,000) */
export const WA_RESIDENCE_CONCESSION: ResidenceConcession[] = [
  {
    effectiveFrom: '2008-07-01',
    maxValue: 200000,
    brackets: [
      { min: 0, max: 120000, base: 0, ratePer100: 1.50 },
      { min: 120001, max: 200000, base: 1800, ratePer100: 4.04 },
    ],
    sourceUrl: 'https://www.wa.gov.au/government/publications/duties-fact-sheet-residential-concession',
    lastVerified: '2026-11-20',
  },
];
