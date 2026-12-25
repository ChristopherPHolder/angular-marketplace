import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface FeePreviewNumbers {
  readonly price: number;
  readonly rate: number;
}

export interface FeePreviewResult {
  /** Our fee. */
  readonly fee: number;
  /** You get. */
  readonly net: number;
}

/** What people can change, and how far. */
export const FEE_PREVIEW_FIELDS: readonly PlayedNumber<
  keyof FeePreviewNumbers
>[] = [
  {
    name: 'price',
    label: 'Sale price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  { name: 'rate', label: 'Fee in %', unit: '', min: 0, max: 30, step: 1 },
];

export const FEE_PREVIEW_OUTCOMES: readonly Outcome<keyof FeePreviewResult>[] =
  [
    { name: 'fee', label: 'Our fee', unit: 'money' },
    { name: 'net', label: 'You get', unit: 'money' },
  ];

/** Works out what the numbers come to. */
export function workOutFeePreview({
  price,
  rate,
}: FeePreviewNumbers): FeePreviewResult {
  const fee = Math.round(price * rate) / 100;
  const net = price - fee;
  return { fee, net };
}
