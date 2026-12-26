import { ownIds } from '@marketplace/core/sources/util';
import type { Money } from '@marketplace/toolkit/money';

/** As text, so nothing gets lost on the way: `"129.50"`. */
export interface Decimal {
  readonly amount: string;
  readonly currency: string;
}
export const fromDecimal = ({ amount, currency }: Decimal): Money => ({
  amount: Number(amount),
  currency,
});
export const toDecimal = ({ amount, currency }: Money): Decimal => ({
  amount: amount.toFixed(2),
  currency,
});

export const fromGrams = (grams: number): number => grams / 1000;
export const toGrams = (kilograms: number): number =>
  Math.round(kilograms * 1000);

/** Their `812` is `shipping-provider:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('shipping-provider');
