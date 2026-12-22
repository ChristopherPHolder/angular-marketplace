import type { Money } from '@marketplace/toolkit/money';

/** Only the day, such as `2026-03-09`. Nobody there knows the time. */
export const fromDay = (day: string): string => `${day}T00:00:00.000Z`;
export const toDay = (moment: string): string =>
  new Date(moment).toISOString().slice(0, 10);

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

/** `0.19` for 19 percent. */
export const fromFraction = (share: number): number =>
  Math.round(share * 10_000) / 100;
export const toFraction = (percentage: number): number =>
  Math.round(percentage * 100) / 10_000;

/** Their `812` is `finance-provider:812` everywhere else. */
export const fromOwnId = (id: string): string => `finance-provider:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^finance-provider:/, '');

/** Reads their word for something. What the finance provider invents later becomes `otherwise`. */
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
