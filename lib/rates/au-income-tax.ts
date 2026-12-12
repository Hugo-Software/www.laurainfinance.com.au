export interface TaxBracket {
  min: number;
  max: number;
  rate: number;
  base: number;
}

export interface TaxYear {
  label: string;
  year: string;
  brackets: TaxBracket[];
  medicareRate: number;
  sourceUrl: string;
  lastVerified: string;
}

export const AU_INCOME_TAX: TaxYear[] = [
  {
    label: '2026–27',
    year: '2627',
    medicareRate: 0.02,
    sourceUrl: 'https://www.ato.gov.au/rates/individual-income-tax-rates',
    lastVerified: '2026-11-20',
    brackets: [
      { min: 0, max: 18200, rate: 0, base: 0 },
      { min: 18201, max: 45000, rate: 0.15, base: 0 },
      { min: 45001, max: 135000, rate: 0.30, base: 4020 },
      { min: 135001, max: 190000, rate: 0.37, base: 31020 },
      { min: 190001, max: Infinity, rate: 0.45, base: 51370 },
    ],
  },
  {
    label: '2025–26',
    year: '2526',
    medicareRate: 0.02,
    sourceUrl: 'https://www.ato.gov.au/rates/individual-income-tax-rates',
    lastVerified: '2026-11-20',
    brackets: [
      { min: 0, max: 18200, rate: 0, base: 0 },
      { min: 18201, max: 45000, rate: 0.16, base: 0 },
      { min: 45001, max: 135000, rate: 0.30, base: 4288 },
      { min: 135001, max: 190000, rate: 0.37, base: 31288 },
      { min: 190001, max: Infinity, rate: 0.45, base: 51638 },
    ],
  },
];
