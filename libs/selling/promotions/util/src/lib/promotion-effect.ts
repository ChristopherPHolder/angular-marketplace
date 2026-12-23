import { Promotion, savingsWith } from '@marketplace/entities/promotion/model';
import type { Money } from '@marketplace/toolkit/money';

/** What one thing costs with it. */
export interface PriceEffect {
  readonly price: Money;
  /** How much one has to add to the bag before it counts, if anything. */
  readonly missing?: Money;
}

export function priceWith(
  promotion: Pick<Promotion, 'percentage' | 'amount' | 'minimum'>,
  price: Money,
): PriceEffect {
  const { percentage, amount, minimum } = promotion;
  const missing = (minimum?.amount ?? 0) - price.amount;
  if (missing > 0)
    return { price, missing: { amount: missing, currency: price.currency } };
  const saved = savingsWith({ percentage, amount }, price).amount;
  const left = Math.round((price.amount - saved) * 100) / 100;
  return { price: { amount: left, currency: price.currency } };
}

/** The most it takes off one of these prices, from 0 to 1. */
export function greatestShare(
  promotion: Pick<Promotion, 'percentage' | 'amount' | 'minimum'>,
  prices: readonly Money[],
): number {
  const shares = prices
    .filter(({ amount }) => amount > 0)
    .map(
      (price) => 1 - priceWith(promotion, price).price.amount / price.amount,
    );
  return Math.max(0, ...shares);
}
