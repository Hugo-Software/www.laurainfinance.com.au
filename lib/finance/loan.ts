/** Monthly payment for a loan (principal & interest). */
export function pmt(P: number, annualRate: number, years: number): number {
  if (P <= 0) return 0;
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return P / n;
  return (P * r) / (1 - Math.pow(1 + r, -n));
}

/** Monthly payment given a monthly rate and number of months. */
export function pmtMonthly(P: number, r: number, n: number): number {
  if (P <= 0) return 0;
  if (r === 0) return P / n;
  return (P * r) / (1 - Math.pow(1 + r, -n));
}

/** Number of months to repay a loan at a given monthly payment. Returns Infinity if payment <= interest. */
export function monthsToRepay(P: number, r: number, payment: number): number {
  if (P <= 0) return 0;
  if (r === 0) return P / payment;
  if (payment <= P * r) return Infinity;
  return -Math.log(1 - (P * r) / payment) / Math.log(1 + r);
}

/** Simulate an offset account. Returns { months, totalInterest }. */
export function simulateOffset(
  P: number,
  annualRate: number,
  years: number,
  offset: number
): { months: number; totalInterest: number } {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  const m = pmtMonthly(P, r, n);
  const cappedOffset = Math.min(offset, P);

  let bal = P;
  let months = 0;
  let interest = 0;

  while (bal > 0.01 && months < 600) {
    const i = Math.max(0, bal - cappedOffset) * r;
    interest += i;
    bal = bal + i - m;
    months++;
  }

  return { months, totalInterest: interest };
}
