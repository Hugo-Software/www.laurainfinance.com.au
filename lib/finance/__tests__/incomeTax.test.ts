import { describe, it, expect } from 'vitest';
import { incomeTax } from '../incomeTax';

describe('income tax 2026-27', () => {
  it('$95,000 taxable income', () => {
    const result = incomeTax(95_000, '2627');
    expect(result.tax).toBeCloseTo(19020, 0);
    expect(result.medicare).toBeCloseTo(1900, 0);
  });

  it('$45,000 — boundary of second bracket', () => {
    const result = incomeTax(45_000, '2627');
    expect(result.tax).toBeCloseTo(4020, 0);
  });

  it('$135,000 — boundary of third bracket', () => {
    const result = incomeTax(135_000, '2627');
    expect(result.tax).toBeCloseTo(31020, 0);
  });

  it('$190,000 — boundary of fourth bracket', () => {
    const result = incomeTax(190_000, '2627');
    expect(result.tax).toBeCloseTo(51370, 0);
  });

  it('$0 income — no NaN, no tax', () => {
    const result = incomeTax(0, '2627');
    expect(result.tax).toBe(0);
    expect(result.medicare).toBe(0);
    expect(result.averageRate).toBe(0);
    expect(Number.isNaN(result.averageRate)).toBe(false);
  });

  it('$18,200 — tax-free threshold', () => {
    const result = incomeTax(18_200, '2627');
    expect(result.tax).toBe(0);
  });

  it('take-home calculated correctly', () => {
    const result = incomeTax(95_000, '2627');
    expect(result.takeHome).toBeCloseTo(95_000 - 19020 - 1900, 0);
  });
});

describe('income tax 2025-26', () => {
  it('$95,000 taxable income', () => {
    const result = incomeTax(95_000, '2526');
    expect(result.tax).toBeCloseTo(19288, 0);
  });

  it('$45,000 — boundary', () => {
    const result = incomeTax(45_000, '2526');
    expect(result.tax).toBeCloseTo(4288, 0);
  });
});
