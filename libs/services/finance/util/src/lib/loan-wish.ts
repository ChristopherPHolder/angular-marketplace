import { EXAMPLE_LENDERS, Lender, Limits } from './lenders';
import { amountToBorrow } from './loan';

/** What somebody wants to buy, and how they would like to pay for it. */
export interface LoanWish {
  readonly price: number;
  /** What they pay themselves, at the start. */
  readonly down: number;
  readonly months: number;
}

export const PRICES: Limits = { from: 500, to: 1_500_000 };
/** Nobody lends everything, and nobody needs a loan for the last few percent. */
const MOST_DOWN = 0.9;
/** From here on it is a home, which takes many years. */
const LIKE_A_HOME = 60_000;

/** What most people would ask about a thing with this price. */
export function usualWish(price: number): LoanWish {
  return fitWish({
    price,
    down: price / 5,
    months: price < LIKE_A_HOME ? 48 : 240,
  });
}

/** What the questions can go up to, and in which steps. */
export function limitsOf(wish: LoanWish): {
  readonly down: Limits & { readonly step: number };
  readonly months: Limits & { readonly step: number };
} {
  const step = stepFor(wish.price);
  const months = monthsFor(amountToBorrow(wish.price, wish.down));
  return {
    down: { from: 0, to: down(wish.price * MOST_DOWN, step), step },
    months: { ...months, step: months.to > 120 ? 12 : 6 },
  };
}

/** Brings a wish back to what somebody lends, such as one from the address. */
export function fitWish(wish: LoanWish): LoanWish {
  const price = within(Math.round(wish.price), PRICES);
  const down = limitsOf({ ...wish, price, down: 0 }).down;
  const paid = within(nearest(wish.down, down.step), down);
  const { months } = limitsOf({ ...wish, price, down: paid });
  return {
    price,
    down: paid,
    months: within(nearest(wish.months, months.step), months),
  };
}

/** The shortest and the longest time anybody lends this much for. */
export function monthsFor(
  amount: number,
  lenders: readonly Lender[] = EXAMPLE_LENDERS,
): Limits {
  const willing = lenders.filter(
    (lender) => amount >= lender.amount.from && amount <= lender.amount.to,
  );
  const all = (willing.length ? willing : lenders).map(({ months }) => months);
  return {
    from: Math.min(...all.map(({ from }) => from)),
    to: Math.max(...all.map(({ to }) => to)),
  };
}

/** Fine enough to be useful, and coarse enough for a slider. */
function stepFor(price: number): number {
  return price < 5000 ? 50 : price < 50_000 ? 250 : 2500;
}

const within = (value: number, { from, to }: Limits) =>
  Math.min(Math.max(value, from), to);
const nearest = (value: number, step: number) =>
  Math.round(value / step) * step;
const down = (value: number, step: number) => Math.floor(value / step) * step;
