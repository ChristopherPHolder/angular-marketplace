import type { Money } from '@marketplace/toolkit/money';
import type { Bid } from './bid';

/** The first of two equal ones wins. */
export function highestBid(bids: readonly Bid[]): Bid | undefined {
  return bids
    .filter(({ status }) => status !== 'withdrawn')
    .reduce<Bid | undefined>((best, bid) => {
      if (!best) return bid;
      const more = bid.amount.amount - best.amount.amount;
      return more > 0 || (more === 0 && bid.placedAt < best.placedAt)
        ? bid
        : best;
    }, undefined);
}

/** At least five percent more, in steps that are easy to say. */
export function lowestNextBid(current: Money): Money {
  const step = current.amount < 100 ? 1 : current.amount < 1000 ? 10 : 100;
  const amount = Math.ceil((current.amount * 1.05) / step) * step;
  return {
    amount: Math.max(amount, current.amount + step),
    currency: current.currency,
  };
}
