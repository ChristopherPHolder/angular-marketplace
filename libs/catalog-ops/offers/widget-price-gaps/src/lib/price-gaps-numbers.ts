import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface PriceGapsNumbers {
  readonly ours: number;
  readonly best: number;
}

export interface PriceGapsResult {
  /** Gap. */
  readonly gap: number;
  /** Gap in percent. */
  readonly share: number;
}

/** What people can change, and how far. */
export const PRICE_GAPS_FIELDS: readonly PlayedNumber<
  keyof PriceGapsNumbers
>[] = [
  {
    name: 'ours',
    label: 'Our price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  {
    name: 'best',
    label: 'Cheapest price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
];

export const PRICE_GAPS_OUTCOMES: readonly Outcome<keyof PriceGapsResult>[] = [
  { name: 'gap', label: 'Gap', unit: 'money' },
  { name: 'share', label: 'Gap in percent' },
];

/** Works out what the numbers come to. */
export function workOutPriceGaps({
  ours,
  best,
}: PriceGapsNumbers): PriceGapsResult {
  const gap = ours - best;
  const share = best ? Math.round((gap / best) * 100) : 0;
  return { gap, share };
}
