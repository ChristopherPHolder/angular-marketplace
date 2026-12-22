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
export const fromOwnId = (id: string): string => `shipping-provider:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^shipping-provider:/, '');

/** Reads their word for something. What the shipping provider invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
