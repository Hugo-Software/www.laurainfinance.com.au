import { AU_INCOME_TAX } from '@/lib/rates/au-income-tax';

export interface TaxResult {
  tax: number;
  medicare: number;
  takeHome: number;
  marginalRate: number;
  averageRate: number;
}

export function incomeTax(income: number, year: string = '2627'): TaxResult {
  const yearData = AU_INCOME_TAX.find((y) => y.year === year) ?? AU_INCOME_TAX[0];

  if (income <= 0) {
    return { tax: 0, medicare: 0, takeHome: 0, marginalRate: 0, averageRate: 0 };
  }

  let tax = 0;
  let marginalRate = 0;

  for (const bracket of yearData.brackets) {
    if (income >= bracket.min) {
      const thresholdStart = bracket.min <= 1 ? 0 : bracket.min - 1;
      if (income > thresholdStart) {
        marginalRate = bracket.rate;
      }
    }
  }

  // Calculate tax using the base + rate on excess method
  for (let i = yearData.brackets.length - 1; i >= 0; i--) {
    const bracket = yearData.brackets[i];
    if (income >= bracket.min) {
      const threshold = bracket.min <= 1 ? 0 : bracket.min - 1;
      tax = bracket.base + (income - threshold) * bracket.rate;
      break;
    }
  }

  const medicare = income * yearData.medicareRate;
  const takeHome = income - tax - medicare;
  const averageRate = income > 0 ? (tax + medicare) / income : 0;

  return { tax, medicare, takeHome, marginalRate, averageRate };
}
