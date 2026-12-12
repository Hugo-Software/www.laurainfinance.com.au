import { describe, it, expect } from 'vitest';
import { stampDutyWA, generalDuty } from '../stampDutyWA';

describe('WA general duty', () => {
  it('$650,000 property', () => {
    expect(generalDuty(650_000)).toBeCloseTo(24890.00, 1);
  });

  it('$1,000,000 property', () => {
    expect(generalDuty(1_000_000)).toBeCloseTo(42615.50, 1);
  });
});

describe('WA first home buyer', () => {
  it('home at $550,000 — exempt', () => {
    const result = stampDutyWA(550_000, 'home', 'first');
    expect(result.duty).toBe(0);
    expect(result.rateLabel).toBe('First home – exempt');
  });

  it('home at $700,000 — first home owner rate', () => {
    const result = stampDutyWA(700_000, 'home', 'first');
    expect(result.duty).toBeCloseTo(16150.00, 1);
    expect(result.rateLabel).toBe('First home owner rate');
  });

  it('home at $800,000 — top of first home owner rate', () => {
    const result = stampDutyWA(800_000, 'home', 'first');
    expect(result.duty).toBeCloseTo(32300.00, 1);
  });

  it('home at $800,000 is cheaper than general rate', () => {
    const fhoResult = stampDutyWA(800_000, 'home', 'first');
    const generalResult = generalDuty(800_000);
    expect(fhoResult.duty).toBeLessThan(generalResult);
  });

  it('vacant land at $500,000 — first home owner rate', () => {
    const result = stampDutyWA(500_000, 'land', 'first');
    expect(result.duty).toBeCloseTo(10070.00, 1);
    expect(result.rateLabel).toBe('First home owner rate');
  });

  it('vacant land at $400,000 — exempt', () => {
    const result = stampDutyWA(400_000, 'land', 'first');
    expect(result.duty).toBe(0);
    expect(result.rateLabel).toBe('First home – exempt');
  });

  it('home over $800,000 uses general rate', () => {
    const result = stampDutyWA(900_000, 'home', 'first');
    expect(result.duty).toBe(generalDuty(900_000));
    expect(result.rateLabel).toBe('General (over threshold)');
  });
});

describe('WA owner-occupier concession', () => {
  it('home at $180,000 — concession rate', () => {
    const result = stampDutyWA(180_000, 'home', 'owner');
    expect(result.duty).toBeCloseTo(4224.00, 1);
    expect(result.rateLabel).toBe('Residence concession');
  });

  it('home over $200,000 — general rate', () => {
    const result = stampDutyWA(250_000, 'home', 'owner');
    expect(result.duty).toBe(generalDuty(250_000));
    expect(result.rateLabel).toBe('General rate');
  });

  it('land purchase by owner-occupier — general rate (no concession for land)', () => {
    const result = stampDutyWA(180_000, 'land', 'owner');
    expect(result.duty).toBe(generalDuty(180_000));
  });
});

describe('investor', () => {
  it('always uses general rate', () => {
    const result = stampDutyWA(650_000, 'home', 'investor');
    expect(result.duty).toBe(generalDuty(650_000));
    expect(result.rateLabel).toBe('General rate');
  });
});
