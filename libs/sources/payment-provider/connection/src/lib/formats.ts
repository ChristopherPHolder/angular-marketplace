import { ownIds } from '@marketplace/core/sources/util';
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
export const { fromOwnId, toOwnId } = ownIds('payment-provider');
