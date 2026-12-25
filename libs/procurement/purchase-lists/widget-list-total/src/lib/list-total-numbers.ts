import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface ListTotalNumbers {
  readonly items: number;
  readonly price: number;
}

export interface ListTotalResult {
  /** Total. */
  readonly total: number;
  /** Of that tax at 19 %. */
  readonly tax: number;
}

/** What people can change, and how far. */
export const LIST_TOTAL_FIELDS: readonly PlayedNumber<
  keyof ListTotalNumbers
>[] = [
  {
    name: 'items',
    label: 'Items on the list',
    unit: '',
    min: 1,
    max: 200,
    step: 1,
  },
  {
    name: 'price',
    label: 'Average price',
    unit: 'money',
    min: 1,
    max: 5000,
    step: 1,
  },
];

export const LIST_TOTAL_OUTCOMES: readonly Outcome<keyof ListTotalResult>[] = [
  { name: 'total', label: 'Total', unit: 'money' },
  { name: 'tax', label: 'Of that tax at 19 %', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutListTotal({
  items,
  price,
}: ListTotalNumbers): ListTotalResult {
  const total = items * price;
  const tax = Math.round((total / 119) * 19 * 100) / 100;
  return { total, tax };
}
