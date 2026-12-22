import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';

/** Only where it is. Every picture they send has the same size. */
export const fromAddress = (src: string): Picture => ({
  src,
  alt: '',
  width: 960,
  height: 720,
});
export const toAddress = ({ src }: Picture): string => src;

/** In the smallest unit, with the currency in small letters. */
export interface Minor {
  readonly value: number;
  readonly currency: string;
}
export const fromMinor = ({ value, currency }: Minor): Money => ({
  amount: value / 100,
  currency: currency.toUpperCase(),
});
export const toMinor = ({ amount, currency }: Money): Minor => ({
  value: Math.round(amount * 100),
  currency: currency.toLowerCase(),
});

/** Seconds since 1970. */
export const fromSeconds = (seconds: number): string =>
  new Date(seconds * 1000).toISOString();
export const toSeconds = (moment: string): number =>
  Math.floor(Date.parse(moment) / 1000);

/** Their `812` is `payment-provider:812` everywhere else. */
export const fromOwnId = (id: string): string => `payment-provider:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^payment-provider:/, '');

/** Reads their word for something. What the payment provider invents later becomes `otherwise`. */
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
