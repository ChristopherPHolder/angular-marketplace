import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface TaxEstimateNumbers {
  readonly price: number;
  readonly rate: number;
}

export interface TaxEstimateResult {
  /** Tax in it. */
  readonly tax: number;
  /** Price without tax. */
  readonly net: number;
}

/** What people can change, and how far. */
export const TAX_ESTIMATE_FIELDS: readonly PlayedNumber<
  keyof TaxEstimateNumbers
>[] = [
  {
    name: 'price',
    label: 'Price with tax',
    unit: 'money',
    min: 10,
    max: 5000,
    step: 10,
  },
  {
    name: 'rate',
    label: 'Tax where you live',
    unit: '%',
    min: 0,
    max: 27,
    step: 1,
  },
];

export const TAX_ESTIMATE_OUTCOMES: readonly Outcome<
  keyof TaxEstimateResult
>[] = [
  { name: 'tax', label: 'Tax in it', unit: 'money' },
  { name: 'net', label: 'Price without tax', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutTaxEstimate({
  price,
  rate,
}: TaxEstimateNumbers): TaxEstimateResult {
  const net = price / (1 + rate / 100);
  const tax = price - net;
  return { tax, net };
}
