import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface DiscountAskedNumbers {
  readonly total: number;
  readonly discount: number;
}

export interface DiscountAskedResult {
  /** Price after discount. */
  readonly left: number;
  /** Given away. */
  readonly given: number;
}

/** What people can change, and how far. */
export const DISCOUNT_ASKED_FIELDS: readonly PlayedNumber<
  keyof DiscountAskedNumbers
>[] = [
  {
    name: 'total',
    label: 'Offer total',
    unit: 'money',
    min: 1,
    max: 1000000,
    step: 1,
  },
  {
    name: 'discount',
    label: 'Discount asked in %',
    unit: '',
    min: 0,
    max: 60,
    step: 1,
  },
];

export const DISCOUNT_ASKED_OUTCOMES: readonly Outcome<
  keyof DiscountAskedResult
>[] = [
  { name: 'left', label: 'Price after discount', unit: 'money' },
  { name: 'given', label: 'Given away', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutDiscountAsked({
  total,
  discount,
}: DiscountAskedNumbers): DiscountAskedResult {
  const given = Math.round(total * discount) / 100;
  const left = total - given;
  return { left, given };
}
