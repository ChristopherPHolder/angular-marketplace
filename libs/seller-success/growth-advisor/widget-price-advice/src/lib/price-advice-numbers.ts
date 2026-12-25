import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface PriceAdviceNumbers {
  readonly price: number;
  readonly cut: number;
  readonly fee: number;
}

export interface PriceAdviceResult {
  /** New price. */
  readonly next: number;
  /** You get. */
  readonly net: number;
}

/** What people can change, and how far. */
export const PRICE_ADVICE_FIELDS: readonly PlayedNumber<
  keyof PriceAdviceNumbers
>[] = [
  {
    name: 'price',
    label: 'Your price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  { name: 'cut', label: 'Reduce by %', unit: '', min: 0, max: 50, step: 1 },
  { name: 'fee', label: 'Fee in %', unit: '', min: 0, max: 30, step: 1 },
];

export const PRICE_ADVICE_OUTCOMES: readonly Outcome<
  keyof PriceAdviceResult
>[] = [
  { name: 'next', label: 'New price', unit: 'money' },
  { name: 'net', label: 'You get', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutPriceAdvice({
  price,
  cut,
  fee,
}: PriceAdviceNumbers): PriceAdviceResult {
  const next = Math.round(price * (100 - cut)) / 100;
  const net = Math.round(next * (100 - fee)) / 100;
  return { next, net };
}
