import { LoanCost, effectiveInterest, loanCost } from './loan';

/** A bank, and what it lends. */
export interface Lender {
  readonly name: string;
  /** What is good about it, in a few words. */
  readonly note: string;
  /** In percent a year. */
  readonly interest: number;
  readonly months: Limits;
  readonly amount: Limits;
}

export interface Limits {
  readonly from: number;
  readonly to: number;
}

/** What one of them would ask for. An example, never an offer. */
export interface LoanExample extends LoanCost {
  readonly lender: Lender;
  /** What a year really costs, in percent. */
  readonly effectiveInterest: number;
}

/** Made up, like everybody in this demo. A client asks its own banks instead. */
export const EXAMPLE_LENDERS: readonly Lender[] = [
  {
    name: 'Quarrystone Bank',
    note: 'Paying it back earlier costs nothing',
    interest: 4.9,
    months: { from: 6, to: 48 },
    amount: { from: 500, to: 50_000 },
  },
  {
    name: 'Fairlane Finance',
    note: 'One month a year without a payment',
    interest: 5.4,
    months: { from: 12, to: 84 },
    amount: { from: 1000, to: 75_000 },
  },
  {
    name: 'Wrenfield Savings',
    note: 'Also for people who work for themselves',
    interest: 6.2,
    months: { from: 12, to: 120 },
    amount: { from: 2000, to: 150_000 },
  },
  {
    name: 'Tallowmere Home Loans',
    note: 'The interest stays the same for ten years',
    interest: 3.6,
    months: { from: 120, to: 420 },
    amount: { from: 50_000, to: 1_000_000 },
  },
  {
    name: 'Oldbridge Mutual',
    note: 'Up to 5 % a year can be paid back extra',
    interest: 3.9,
    months: { from: 120, to: 360 },
    amount: { from: 30_000, to: 800_000 },
  },
];

/** What everybody would ask who lends that much for that long, the cheapest first. */
export function compareLenders(
  { amount, months }: { readonly amount: number; readonly months: number },
  lenders: readonly Lender[] = EXAMPLE_LENDERS,
): readonly LoanExample[] {
  return lenders
    .filter(
      (lender) =>
        isWithin(amount, lender.amount) && isWithin(months, lender.months),
    )
    .map((lender) => ({
      lender,
      ...loanCost({ amount, months, interest: lender.interest }),
      effectiveInterest: effectiveInterest(lender.interest),
    }))
    .sort((one, other) => one.cost - other.cost);
}

const isWithin = (value: number, { from, to }: Limits) =>
  value >= from && value <= to;
