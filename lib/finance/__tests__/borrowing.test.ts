import { describe, it, expect } from 'vitest';
import { borrowingPower, borrowingPowerSimple } from '../borrowing';

describe('borrowing power (simple 72% method)', () => {
  it('$110k income, $3,200 expenses, 6% rate → $423,000', () => {
    const result = borrowingPowerSimple(110_000, 0, 3_200, 0, 6);
    expect(result).toBe(423_000);
  });
});

describe('borrowing power (real tax method)', () => {
  it('$110k income, $3,200 expenses, 6% rate — reasonable range', () => {
    const result = borrowingPower(110_000, 0, 3_200, 0, 6);
    // Real tax gives a slightly different number than the 72% approximation
    expect(result.borrowAmount).toBeGreaterThan(400_000);
    expect(result.borrowAmount).toBeLessThan(500_000);
    expect(result.assessedRate).toBe(9);
  });

  it('zero income returns zero', () => {
    const result = borrowingPower(0, 0, 3_200, 0, 6);
    expect(result.borrowAmount).toBe(0);
  });

  it('partner income adds to borrowing power', () => {
    const single = borrowingPower(110_000, 0, 3_200, 0, 6);
    const dual = borrowingPower(110_000, 80_000, 3_200, 0, 6);
    expect(dual.borrowAmount).toBeGreaterThan(single.borrowAmount);
  });
});
