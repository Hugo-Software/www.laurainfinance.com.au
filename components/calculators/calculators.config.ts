import { pmt, pmtMonthly, monthsToRepay, simulateOffset } from '@/lib/finance/loan';
import { borrowingPowerSimple } from '@/lib/finance/borrowing';
import { stampDutyWA, type BuyerType, type PropertyType } from '@/lib/finance/stampDutyWA';
import { incomeTax } from '@/lib/finance/incomeTax';
import { money, percent, duration } from '@/lib/finance/format';
import type { BarData, StatItem } from './ResultPanel';

export interface CalculatorChoice {
  key: string;
  label: string;
  options: { id: string; label: string }[];
}

export interface CalculatorInput {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  group?: string;
}

export interface CalculatorResult {
  title: string;
  desc: string;
  choices: CalculatorChoice[];
  inputs: CalculatorInput[];
  headlineLabel: string;
  headlineValue: string;
  bar: BarData | null;
  stats: StatItem[];
  note: string;
}

export type TabId =
  | 'repay'
  | 'borrow'
  | 'extra'
  | 'howlong'
  | 'offset'
  | 'split'
  | 'compare'
  | 'budget'
  | 'stamp'
  | 'tax';

export const TAB_LABELS: { id: TabId; label: string }[] = [
  { id: 'repay', label: 'Repayments' },
  { id: 'borrow', label: 'Borrowing power' },
  { id: 'extra', label: 'Extra repayments' },
  { id: 'howlong', label: 'How long to repay' },
  { id: 'offset', label: 'Offset account' },
  { id: 'split', label: 'Split loan' },
  { id: 'compare', label: 'Loan comparison' },
  { id: 'budget', label: 'Budget planner' },
  { id: 'stamp', label: 'Stamp duty (WA)' },
  { id: 'tax', label: 'Income tax' },
];

export interface CalcState {
  // Shared loan fields
  amount: number;
  rate: number;
  years: number;
  // Repayments
  freq: string;
  // Borrowing
  income: number;
  income2: number;
  expenses: number;
  debts: number;
  // Extra
  extra: number;
  // How long
  afford: number;
  // Offset
  offset: number;
  // Split
  fixedPct: number;
  fixedRate: number;
  varRate: number;
  // Compare
  rateA: number;
  feeA: number;
  mfeeA: number;
  rateB: number;
  feeB: number;
  mfeeB: number;
  // Budget
  bIncome: number;
  bHousing: number;
  bGroceries: number;
  bTransport: number;
  bUtilities: number;
  bInsurance: number;
  bLifestyle: number;
  bOther: number;
  // Stamp duty
  price: number;
  propType: string;
  buyer: string;
  // Tax
  taxIncome: number;
  taxYear: string;
}

export const DEFAULT_STATE: CalcState = {
  amount: 600_000,
  rate: 6.0,
  years: 30,
  freq: 'monthly',
  income: 110_000,
  income2: 0,
  expenses: 3_200,
  debts: 0,
  extra: 300,
  afford: 4_500,
  offset: 50_000,
  fixedPct: 50,
  fixedRate: 5.6,
  varRate: 6.2,
  rateA: 5.99,
  feeA: 600,
  mfeeA: 10,
  rateB: 5.79,
  feeB: 1_500,
  mfeeB: 15,
  bIncome: 7_500,
  bHousing: 2_600,
  bGroceries: 900,
  bTransport: 500,
  bUtilities: 450,
  bInsurance: 300,
  bLifestyle: 500,
  bOther: 300,
  price: 650_000,
  propType: 'home',
  buyer: 'first',
  taxIncome: 95_000,
  taxYear: '2627',
};

const fmtMoney = (v: number) => money(v);
const fmtPct = (v: number) => percent(v);
const fmtYrs = (v: number) => `${v} years`;
const fmtPctInt = (v: number) => `${v}%`;

export function computeCalculator(tab: TabId, s: CalcState): CalculatorResult {
  const r = s.rate / 100 / 12;
  const n = s.years * 12;
  const monthly = pmtMonthly(s.amount, r, n);
  const baseInterest = monthly * n - s.amount;

  switch (tab) {
    case 'repay': {
      const divs: Record<string, number> = { weekly: 52, fortnightly: 26, monthly: 12 };
      const div = divs[s.freq] || 12;
      const payment = (monthly * 12) / div;
      return {
        title: 'Loan repayments',
        desc: 'See what your repayments could be for a principal and interest loan.',
        choices: [
          {
            key: 'freq',
            label: 'Repayment frequency',
            options: [
              { id: 'weekly', label: 'Weekly' },
              { id: 'fortnightly', label: 'Fortnightly' },
              { id: 'monthly', label: 'Monthly' },
            ],
          },
        ],
        inputs: [
          { key: 'amount', label: 'Loan amount', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'rate', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'years', label: 'Loan term', min: 5, max: 30, step: 1, format: fmtYrs },
        ],
        headlineLabel: `Estimated ${s.freq} repayment`,
        headlineValue: money(payment),
        bar: {
          pct: Math.round((s.amount / (monthly * n)) * 100),
          labelA: `Principal ${money(s.amount)}`,
          labelB: `Interest ${money(baseInterest)}`,
        },
        stats: [
          { label: 'Total interest', value: money(baseInterest) },
          { label: 'Total repaid', value: money(monthly * n) },
        ],
        note: "Assumes the rate stays the same for the whole term. Doesn\u2019t include fees. This is a straight conversion, not the \u201Caccelerated fortnightly\u201D method.",
      };
    }

    case 'borrow': {
      const borrow = borrowingPowerSimple(s.income, s.income2, s.expenses, s.debts, s.rate);
      const monthlyRepayment = pmtMonthly(borrow, r, 360);
      return {
        title: 'Borrowing power',
        desc: 'A rough guide to how much a lender might let you borrow.',
        choices: [],
        inputs: [
          { key: 'income', label: 'Your income (before tax, p.a.)', min: 30_000, max: 500_000, step: 5_000, format: fmtMoney },
          { key: 'income2', label: "Partner\u2019s income (before tax, p.a.)", min: 0, max: 500_000, step: 5_000, format: fmtMoney },
          { key: 'expenses', label: 'Living expenses (per month)', min: 1_000, max: 15_000, step: 100, format: fmtMoney },
          { key: 'debts', label: 'Other loan & card repayments (per month)', min: 0, max: 10_000, step: 50, format: fmtMoney },
          { key: 'rate', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
        ],
        headlineLabel: 'You could borrow around',
        headlineValue: money(borrow),
        bar: null,
        stats: [
          { label: 'Monthly repayment', value: money(monthlyRepayment) },
          { label: 'Assessed at', value: `${percent(s.rate + 3)} p.a.` },
        ],
        note: "Lenders test repayments at a buffer of about 3% above the actual rate. Every lender calculates this differently \u2014 that\u2019s where Laura comes in.",
      };
    }

    case 'extra': {
      const newPay = monthly + s.extra;
      const nNew = s.extra > 0 && r > 0 ? monthsToRepay(s.amount, r, newPay) : n;
      const saved = Math.max(0, baseInterest - (newPay * nNew - s.amount));
      return {
        title: 'Extra repayments',
        desc: 'See how a little extra each month cuts your interest and loan term.',
        choices: [],
        inputs: [
          { key: 'amount', label: 'Loan balance', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'rate', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'years', label: 'Remaining term', min: 5, max: 30, step: 1, format: fmtYrs },
          { key: 'extra', label: 'Extra repayment (per month)', min: 0, max: 5_000, step: 50, format: fmtMoney },
        ],
        headlineLabel: 'You could save in interest',
        headlineValue: money(saved),
        bar: null,
        stats: [
          { label: 'Paid off sooner by', value: duration(n - nNew) },
          { label: 'New monthly repayment', value: money(newPay) },
          { label: 'Paid off in', value: duration(nNew) },
          { label: 'Usual repayment', value: money(monthly) },
        ],
        note: "An offset account can have a similar effect \u2014 every dollar in it reduces the interest you\u2019re charged.",
      };
    }

    case 'howlong': {
      const minPay = s.amount * r;
      const ok = s.afford > minPay + 1;
      const m = ok ? monthsToRepay(s.amount, r, s.afford) : 0;
      return {
        title: 'How long to repay',
        desc: 'Find out how long it takes to pay off your loan at the repayment you choose.',
        choices: [],
        inputs: [
          { key: 'amount', label: 'Loan balance', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'rate', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'afford', label: 'Your repayment (per month)', min: 500, max: 20_000, step: 50, format: fmtMoney },
        ],
        headlineLabel: ok ? 'Your loan is paid off in' : 'Your repayment is too low',
        headlineValue: ok ? duration(m) : 'Increase it',
        bar: null,
        stats: ok
          ? [
              { label: 'Total interest', value: money(s.afford * m - s.amount) },
              { label: 'Total repaid', value: money(s.afford * m) },
              { label: 'Interest this month', value: money(minPay) },
              { label: 'Principal this month', value: money(s.afford - minPay) },
            ]
          : [
              { label: 'Monthly interest', value: money(minPay) },
              { label: 'Minimum to reduce the loan', value: money(minPay + 1) },
            ],
        note: ok
          ? 'Assumes the rate and your repayment stay the same.'
          : 'Your repayment has to be more than the interest charged each month, or the balance never goes down.',
      };
    }

    case 'offset': {
      const result = simulateOffset(s.amount, s.rate, s.years, s.offset);
      const saved = Math.max(0, baseInterest - result.totalInterest);
      const cappedOffset = Math.min(s.offset, s.amount);
      return {
        title: 'Home loan offset',
        desc: 'See how money sitting in an offset account reduces your interest.',
        choices: [],
        inputs: [
          { key: 'amount', label: 'Loan amount', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'rate', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'years', label: 'Loan term', min: 5, max: 30, step: 1, format: fmtYrs },
          { key: 'offset', label: 'Offset account balance', min: 0, max: 1_000_000, step: 5_000, format: fmtMoney },
        ],
        headlineLabel: 'You could save in interest',
        headlineValue: money(saved),
        bar: null,
        stats: [
          { label: 'Paid off sooner by', value: duration(n - result.months) },
          { label: 'Monthly repayment', value: money(monthly) },
          { label: 'Interest this month', value: money(Math.max(0, s.amount - cappedOffset) * r) },
          { label: 'Without an offset', value: money(s.amount * r) },
        ],
        note: 'Assumes your offset balance and repayments stay the same for the life of the loan.',
      };
    }

    case 'split': {
      const fa = (s.amount * s.fixedPct) / 100;
      const va = s.amount - fa;
      const mf = pmt(fa, s.fixedRate, s.years);
      const mv = pmt(va, s.varRate, s.years);
      const blended = s.amount > 0 ? (s.fixedRate * fa + s.varRate * va) / s.amount : 0;
      return {
        title: 'Split loan',
        desc: 'Split your loan between a fixed and a variable rate and see the combined repayment.',
        choices: [],
        inputs: [
          { key: 'amount', label: 'Loan amount', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'fixedPct', label: 'Fixed portion', min: 0, max: 100, step: 5, format: fmtPctInt },
          { key: 'fixedRate', label: 'Fixed rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'varRate', label: 'Variable rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct },
          { key: 'years', label: 'Loan term', min: 5, max: 30, step: 1, format: fmtYrs },
        ],
        headlineLabel: 'Total monthly repayment',
        headlineValue: money(mf + mv),
        bar: {
          pct: s.fixedPct,
          labelA: `Fixed ${money(fa)}`,
          labelB: `Variable ${money(va)}`,
        },
        stats: [
          { label: 'Fixed repayment', value: money(mf) },
          { label: 'Variable repayment', value: money(mv) },
          { label: 'Blended rate', value: percent(blended) },
          { label: 'Total interest', value: money((mf + mv) * n - s.amount) },
        ],
        note: "Fixed rates usually revert to variable after 1\u20135 years. This assumes both rates stay the same for the full term.",
      };
    }

    case 'compare': {
      const mA = pmt(s.amount, s.rateA, s.years);
      const mB = pmt(s.amount, s.rateB, s.years);
      const cA = mA * n - s.amount + s.feeA + s.mfeeA * n;
      const cB = mB * n - s.amount + s.feeB + s.mfeeB * n;
      const d = cA - cB;
      let headlineLabel: string;
      if (Math.abs(d) < 1) headlineLabel = 'Both loans cost the same';
      else if (d > 0) headlineLabel = 'Loan B could save you';
      else headlineLabel = 'Loan A could save you';
      return {
        title: 'Loan comparison',
        desc: 'Compare two loans, including their fees, over the full term.',
        choices: [],
        inputs: [
          { key: 'amount', label: 'Loan amount', min: 100_000, max: 3_000_000, step: 10_000, format: fmtMoney },
          { key: 'years', label: 'Loan term', min: 5, max: 30, step: 1, format: fmtYrs },
          { key: 'rateA', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct, group: 'Loan A' },
          { key: 'feeA', label: 'Upfront fees', min: 0, max: 10_000, step: 100, format: fmtMoney },
          { key: 'mfeeA', label: 'Monthly fee', min: 0, max: 50, step: 1, format: fmtMoney },
          { key: 'rateB', label: 'Interest rate (p.a.)', min: 2, max: 12, step: 0.05, format: fmtPct, group: 'Loan B' },
          { key: 'feeB', label: 'Upfront fees', min: 0, max: 10_000, step: 100, format: fmtMoney },
          { key: 'mfeeB', label: 'Monthly fee', min: 0, max: 50, step: 1, format: fmtMoney },
        ],
        headlineLabel,
        headlineValue: money(Math.abs(d)),
        bar: null,
        stats: [
          { label: 'Loan A repayment', value: `${money(mA)}/mth` },
          { label: 'Loan B repayment', value: `${money(mB)}/mth` },
          { label: 'Loan A total cost', value: money(cA) },
          { label: 'Loan B total cost', value: money(cB) },
        ],
        note: "Total cost is interest plus fees over the full term. Advertised comparison rates use a standard $150,000 loan over 25 years, so they won\u2019t match this.",
      };
    }

    case 'budget': {
      const spend =
        s.bHousing + s.bGroceries + s.bTransport + s.bUtilities + s.bInsurance + s.bLifestyle + s.bOther;
      const left = s.bIncome - spend;
      return {
        title: 'Budget planner',
        desc: "Add up where your money goes each month and see what\u2019s left.",
        choices: [],
        inputs: [
          { key: 'bIncome', label: 'Take-home income (per month)', min: 1_000, max: 30_000, step: 100, format: fmtMoney },
          { key: 'bHousing', label: 'Rent or mortgage', min: 0, max: 10_000, step: 50, format: fmtMoney, group: 'Monthly spending' },
          { key: 'bGroceries', label: 'Groceries', min: 0, max: 3_000, step: 25, format: fmtMoney },
          { key: 'bTransport', label: 'Transport & fuel', min: 0, max: 3_000, step: 25, format: fmtMoney },
          { key: 'bUtilities', label: 'Bills & utilities', min: 0, max: 2_000, step: 25, format: fmtMoney },
          { key: 'bInsurance', label: 'Insurance & health', min: 0, max: 2_000, step: 25, format: fmtMoney },
          { key: 'bLifestyle', label: 'Eating out & entertainment', min: 0, max: 3_000, step: 25, format: fmtMoney },
          { key: 'bOther', label: 'Everything else', min: 0, max: 5_000, step: 25, format: fmtMoney },
        ],
        headlineLabel: left >= 0 ? 'Left over each month' : 'Over budget each month',
        headlineValue: money(Math.abs(left)),
        bar: {
          pct: Math.min(100, s.bIncome > 0 ? Math.round((spend / s.bIncome) * 100) : 0),
          labelA: `Spending ${money(spend)}`,
          labelB: `Income ${money(s.bIncome)}`,
        },
        stats: [
          { label: 'Left over per year', value: money(left * 12) },
          { label: 'Savings rate', value: `${s.bIncome > 0 ? Math.max(0, Math.round((left / s.bIncome) * 100)) : 0}%` },
          { label: 'Total spending', value: money(spend) },
          { label: 'Housing share of income', value: `${s.bIncome > 0 ? Math.round((s.bHousing / s.bIncome) * 100) : 0}%` },
        ],
        note: 'Lenders look closely at your spending. A clear budget makes your application stronger.',
      };
    }

    case 'stamp': {
      const result = stampDutyWA(s.price, s.propType as PropertyType, s.buyer as BuyerType);
      return {
        title: 'Stamp duty (WA)',
        desc: 'Estimate the transfer duty on a property purchase in Western Australia.',
        choices: [
          {
            key: 'propType',
            label: 'Buying',
            options: [
              { id: 'home', label: 'A home' },
              { id: 'land', label: 'Vacant land' },
            ],
          },
          {
            key: 'buyer',
            label: "I\u2019m a",
            options: [
              { id: 'first', label: 'First home buyer' },
              { id: 'owner', label: 'Owner-occupier' },
              { id: 'investor', label: 'Investor' },
            ],
          },
        ],
        inputs: [
          { key: 'price', label: 'Purchase price', min: 100_000, max: 3_000_000, step: 5_000, format: fmtMoney },
        ],
        headlineLabel: 'Estimated transfer duty',
        headlineValue: money(result.duty),
        bar: null,
        stats: [
          { label: 'Rate applied', value: result.rateLabel },
          { label: 'Effective rate', value: `${result.effectiveRate.toFixed(2)}%` },
          { label: 'Saving vs general rate', value: money(result.saving) },
          { label: 'Price plus duty', value: money(s.price + result.duty) },
        ],
        note: "WA rates for agreements from 7 May 2026. First home buyers pay no duty on homes up to $600,000 (vacant land up to $450,000). Excludes the foreign buyer surcharge, Landgate fees and the First Home Owner Grant.",
      };
    }

    case 'tax': {
      const result = incomeTax(s.taxIncome, s.taxYear);
      return {
        title: 'Income tax',
        desc: 'Estimate your tax and take-home pay as an Australian resident.',
        choices: [
          {
            key: 'taxYear',
            label: 'Financial year',
            options: [
              { id: '2627', label: '2026\u201327' },
              { id: '2526', label: '2025\u201326' },
            ],
          },
        ],
        inputs: [
          { key: 'taxIncome', label: 'Taxable income (p.a.)', min: 0, max: 400_000, step: 1_000, format: fmtMoney },
        ],
        headlineLabel: 'Take-home pay per year',
        headlineValue: money(result.takeHome),
        bar: s.taxIncome > 0
          ? {
              pct: Math.round((result.takeHome / s.taxIncome) * 100),
              labelA: `Take-home ${money(result.takeHome)}`,
              labelB: `Tax & Medicare ${money(result.tax + result.medicare)}`,
            }
          : null,
        stats: [
          { label: 'Income tax', value: money(result.tax) },
          { label: 'Medicare levy (2%)', value: money(result.medicare) },
          { label: 'Per fortnight', value: money(result.takeHome / 26) },
          { label: 'Per month', value: money(result.takeHome / 12) },
          { label: 'Marginal rate', value: `${Math.round(result.marginalRate * 100)}%` },
          { label: 'Average rate', value: `${(result.averageRate * 100).toFixed(1)}%` },
        ],
        note: "ATO resident rates with the full tax-free threshold. Medicare levy at 2%, without the low-income reduction or surcharge. Excludes tax offsets.",
      };
    }
  }
}
