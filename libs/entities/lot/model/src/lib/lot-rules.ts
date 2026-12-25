import type { Money } from '@marketplace/toolkit/money';
import type { Lot } from './lot';

/** The least somebody can bid now: a step of about a twentieth above the highest. */
export function nextLotBid({
  highest,
  startingPrice,
}: Pick<Lot, 'highest' | 'startingPrice'>): Money {
  if (!highest) return startingPrice;
  return {
    ...highest,
    amount: highest.amount + Math.max(1, Math.round(highest.amount / 20)),
  };
}

export function lotProblem({
  status,
  highest,
  reserve,
}: Lot): string | undefined {
  if (status !== 'sold') return undefined;
  if (!highest) return 'Nobody bid on it';
  if (reserve && highest.amount < reserve.amount)
    return 'The bid is below the lowest price';
  return undefined;
}
