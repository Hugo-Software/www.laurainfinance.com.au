import { incomeTax } from './incomeTax';

/**
 * Rough borrowing power estimate.
 * Uses actual income tax calculation for more accurate after-tax income,
 * rather than the flat 72% approximation.
 */
export function borrowingPower(
  income1: number,
  income2: number,
  expenses: number,
  debts: number,
  rate: number
): {
  borrowAmount: number;
  monthlyRepayment: number;
  assessedRate: number;
} {
  // Use real after-tax income for each earner
  const afterTax1 = income1 > 0 ? incomeTax(income1, '2627').takeHome : 0;
  const afterTax2 = income2 > 0 ? incomeTax(income2, '2627').takeHome : 0;
  const netMonthly = (afterTax1 + afterTax2) / 12;

  const surplus = Math.max(0, netMonthly - expenses - debts);
  const assessedRate = rate + 3;
  const ra = assessedRate / 100 / 12;
  const n = 360; // 30 years

  let borrow: number;
  if (ra === 0) {
    borrow = surplus * n;
  } else {
    borrow = surplus * (1 - Math.pow(1 + ra, -n)) / ra;
  }
  borrow = Math.round(borrow / 1000) * 1000;

  // Monthly repayment at the actual rate
  const r = rate / 100 / 12;
  const monthlyRepayment = r === 0 ? borrow / n : (borrow * r) / (1 - Math.pow(1 + r, -n));

  return { borrowAmount: borrow, monthlyRepayment, assessedRate };
}

/**
 * Simple 72% approximation version for quick estimates.
 */
export function borrowingPowerSimple(
  income1: number,
  income2: number,
  expenses: number,
  debts: number,
  rate: number
): number {
  const netMonthly = (income1 + income2) * 0.72 / 12;
  const surplus = Math.max(0, netMonthly - expenses - debts);
  const ra = (rate + 3) / 100 / 12;
  if (ra === 0) return Math.round(surplus * 360 / 1000) * 1000;
  return Math.round(surplus * (1 - Math.pow(1 + ra, -360)) / ra / 1000) * 1000;
}
