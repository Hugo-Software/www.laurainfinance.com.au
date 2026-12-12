import {
  WA_GENERAL_DUTY,
  WA_FIRST_HOME_OWNER_RATE,
  WA_RESIDENCE_CONCESSION,
} from '@/lib/rates/wa-duty';

export type BuyerType = 'first' | 'owner' | 'investor';
export type PropertyType = 'home' | 'land';

export interface StampDutyResult {
  duty: number;
  rateLabel: string;
  generalDuty: number;
  effectiveRate: number;
  saving: number;
}

/** Calculate duty per $100 or part thereof above a threshold. */
function dutyOnExcess(value: number, threshold: number, ratePer100: number): number {
  return Math.ceil((value - threshold) / 100) * ratePer100;
}

/** General WA transfer duty. */
export function generalDuty(value: number): number {
  for (let i = WA_GENERAL_DUTY.length - 1; i >= 0; i--) {
    const b = WA_GENERAL_DUTY[i];
    if (value >= b.min) {
      const threshold = b.min <= 1 ? 0 : b.min - 1;
      return b.base + dutyOnExcess(value, threshold, b.ratePer100);
    }
  }
  return 0;
}

export function stampDutyWA(
  value: number,
  propertyType: PropertyType,
  buyerType: BuyerType
): StampDutyResult {
  const gen = generalDuty(value);
  const isHome = propertyType === 'home';

  // First home buyer
  if (buyerType === 'first') {
    const fho = WA_FIRST_HOME_OWNER_RATE[0];
    const tier = isHome ? fho.home : fho.land;

    if (value <= tier.nilTo) {
      return {
        duty: 0,
        rateLabel: 'First home – exempt',
        generalDuty: gen,
        effectiveRate: 0,
        saving: gen,
      };
    }

    if (value <= tier.upTo) {
      const duty = dutyOnExcess(value, tier.nilTo, tier.ratePer100);
      return {
        duty,
        rateLabel: 'First home owner rate',
        generalDuty: gen,
        effectiveRate: value > 0 ? (duty / value) * 100 : 0,
        saving: gen - duty,
      };
    }

    // Over threshold — general rate applies
    return {
      duty: gen,
      rateLabel: 'General (over threshold)',
      generalDuty: gen,
      effectiveRate: value > 0 ? (gen / value) * 100 : 0,
      saving: 0,
    };
  }

  // Owner-occupier concession (home only, ≤ $200,000)
  if (buyerType === 'owner' && isHome) {
    const conc = WA_RESIDENCE_CONCESSION[0];
    if (value <= conc.maxValue) {
      let duty = 0;
      for (let i = conc.brackets.length - 1; i >= 0; i--) {
        const b = conc.brackets[i];
        if (value >= b.min) {
          const threshold = b.min <= 1 ? 0 : b.min - 1;
          duty = b.base + dutyOnExcess(value, threshold, b.ratePer100);
          break;
        }
      }
      return {
        duty,
        rateLabel: 'Residence concession',
        generalDuty: gen,
        effectiveRate: value > 0 ? (duty / value) * 100 : 0,
        saving: gen - duty,
      };
    }
  }

  // General rate (investor, or owner-occupier above concession threshold)
  return {
    duty: gen,
    rateLabel: 'General rate',
    generalDuty: gen,
    effectiveRate: value > 0 ? (gen / value) * 100 : 0,
    saving: 0,
  };
}
