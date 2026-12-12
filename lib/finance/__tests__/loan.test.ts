import { describe, it, expect } from 'vitest';
import { pmt, pmtMonthly, monthsToRepay, simulateOffset } from '../loan';

describe('pmt', () => {
  it('calculates monthly payment for 600k at 6% over 30 years', () => {
    const m = pmt(600_000, 6, 30);
    expect(m).toBeCloseTo(3597.30, 1);
  });

  it('calculates fortnightly payment', () => {
    const m = pmt(600_000, 6, 30);
    const fortnightly = (m * 12) / 26;
    expect(fortnightly).toBeCloseTo(1660.29, 1);
  });

  it('calculates weekly payment', () => {
    const m = pmt(600_000, 6, 30);
    const weekly = (m * 12) / 52;
    expect(weekly).toBeCloseTo(830.15, 1);
  });

  it('calculates total interest for 600k at 6% over 30 years', () => {
    const m = pmt(600_000, 6, 30);
    const totalInterest = m * 360 - 600_000;
    expect(totalInterest).toBeCloseTo(695029.13, 0);
  });

  it('returns 0 for zero or negative principal', () => {
    expect(pmt(0, 6, 30)).toBe(0);
    expect(pmt(-100, 6, 30)).toBe(0);
  });

  it('handles zero rate', () => {
    const m = pmt(360_000, 0, 30);
    expect(m).toBe(1000);
  });
});

describe('monthsToRepay', () => {
  it('calculates how long to repay 600k at 6% with $4,500/mth', () => {
    const r = 0.06 / 12;
    const months = monthsToRepay(600_000, r, 4500);
    expect(months).toBeCloseTo(220.27, 1);
  });

  it('calculates total interest for how-long-to-repay scenario', () => {
    const r = 0.06 / 12;
    const months = monthsToRepay(600_000, r, 4500);
    const totalInterest = 4500 * months - 600_000;
    expect(totalInterest).toBeCloseTo(391220.88, 0);
  });

  it('returns Infinity when payment <= interest', () => {
    const r = 0.06 / 12;
    const monthlyInterest = 600_000 * r; // $3,000
    expect(monthsToRepay(600_000, r, monthlyInterest)).toBe(Infinity);
    expect(monthsToRepay(600_000, r, 2000)).toBe(Infinity);
  });

  it('handles zero rate', () => {
    expect(monthsToRepay(12000, 0, 1000)).toBe(12);
  });
});

describe('extra repayments', () => {
  it('calculates payoff months and interest saved with +$300/mth extra', () => {
    const P = 600_000;
    const r = 0.06 / 12;
    const n = 360;
    const m = pmtMonthly(P, r, n);
    const newPay = m + 300;
    const nNew = monthsToRepay(P, r, newPay);
    const baseInterest = m * n - P;
    const saved = baseInterest - (newPay * nNew - P);

    expect(nNew).toBeCloseTo(294.46, 1);
    expect(saved).toBeCloseTo(147417.64, 0);
  });

  it('no extra payment means same term', () => {
    const P = 600_000;
    const r = 0.06 / 12;
    const n = 360;
    const m = pmtMonthly(P, r, n);
    const nNew = monthsToRepay(P, r, m);
    expect(nNew).toBeCloseTo(360, 0);
  });
});

describe('simulateOffset', () => {
  it('calculates offset savings for 600k at 6% with $50k offset', () => {
    const result = simulateOffset(600_000, 6, 30, 50_000);
    expect(result.months).toBe(304);
    const baseInterest = pmt(600_000, 6, 30) * 360 - 600_000;
    const saved = baseInterest - result.totalInterest;
    expect(saved).toBeCloseTo(202175.26, 0);
  });

  it('offset >= balance means no interest', () => {
    const result = simulateOffset(100_000, 6, 30, 200_000);
    expect(result.totalInterest).toBeCloseTo(0, 0);
  });

  it('zero offset means normal repayment', () => {
    const result = simulateOffset(600_000, 6, 30, 0);
    expect(result.months).toBe(360);
  });
});

describe('split loan', () => {
  it('calculates fixed and variable repayments for 50/50 split', () => {
    const fixedPayment = pmt(300_000, 5.6, 30);
    const variablePayment = pmt(300_000, 6.2, 30);

    expect(fixedPayment).toBeCloseTo(1722.24, 1);
    expect(variablePayment).toBeCloseTo(1837.41, 1);
  });
});
