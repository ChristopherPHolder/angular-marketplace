/** What comes in and what goes out, every month. */
export interface Household {
  readonly income: number;
  /** Rent, food, insurance: what is gone before anything is left. */
  readonly costs: number;
  /** What other loans take already. */
  readonly loans: number;
}

/** How a payment fits: `easy`, `tight`, or `too-much` when it would go wrong. */
export type Fit = 'easy' | 'tight' | 'too-much';

/** Of what is left at the end of a month, this much can go to a loan. */
const SHARE_TO_LEND = 0.6;
/** And never more of an income than this, whatever is left. */
const SHARE_OF_INCOME = 0.35;

export function leftOver({ income, costs, loans }: Household): number {
  return Math.max(0, income - costs - loans);
}

/**
 * What a household can pay a month and still sleep well. A rule of thumb:
 * a real bank asks for more and may come to something else.
 */
export function affordableMonthly(household: Household): number {
  const { income, loans } = household;
  return Math.max(
    0,
    Math.floor(
      Math.min(
        leftOver(household) * SHARE_TO_LEND,
        income * SHARE_OF_INCOME - loans,
      ),
    ),
  );
}

export function fitOf(monthly: number, household: Household): Fit {
  if (monthly <= affordableMonthly(household)) return 'easy';
  return monthly <= leftOver(household) * 0.85 ? 'tight' : 'too-much';
}
