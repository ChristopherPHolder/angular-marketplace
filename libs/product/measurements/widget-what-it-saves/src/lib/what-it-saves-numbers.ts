import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface WhatItSavesNumbers {
  readonly saved: number;
  readonly price: number;
  readonly years: number;
}

export interface WhatItSavesResult {
  /** Saved over the years. */
  readonly total: number;
  /** Saved a year. */
  readonly yearly: number;
}

/** What people can change, and how far. */
export const WHAT_IT_SAVES_FIELDS: readonly PlayedNumber<
  keyof WhatItSavesNumbers
>[] = [
  {
    name: 'saved',
    label: 'Energy saved a year in kWh',
    unit: '',
    min: 0,
    max: 2000,
    step: 10,
  },
  {
    name: 'price',
    label: 'Price of one kWh',
    unit: 'money',
    min: 0.05,
    max: 2,
    step: 0.01,
  },
  { name: 'years', label: 'Years of use', unit: '', min: 1, max: 25, step: 1 },
];

export const WHAT_IT_SAVES_OUTCOMES: readonly Outcome<
  keyof WhatItSavesResult
>[] = [
  { name: 'total', label: 'Saved over the years', unit: 'money' },
  { name: 'yearly', label: 'Saved a year', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutWhatItSaves({
  saved,
  price,
  years,
}: WhatItSavesNumbers): WhatItSavesResult {
  const yearly = saved * price;
  const total = yearly * years;
  return { total, yearly };
}
