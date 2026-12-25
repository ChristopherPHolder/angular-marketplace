import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface ResaleValueNumbers {
  readonly price: number;
  readonly share: number;
  readonly parts: number;
  readonly hours: number;
  readonly rate: number;
}

export interface ResaleValueResult {
  /** What is left. */
  readonly left: number;
  /** Selling price. */
  readonly value: number;
  /** Cost of the repair. */
  readonly cost: number;
}

/** What people can change, and how far. */
export const RESALE_VALUE_FIELDS: readonly PlayedNumber<
  keyof ResaleValueNumbers
>[] = [
  {
    name: 'price',
    label: 'Price of a new one',
    unit: 'money',
    min: 20,
    max: 5000,
    step: 10,
  },
  {
    name: 'share',
    label: 'Value for its grade',
    unit: '%',
    min: 10,
    max: 90,
    step: 1,
  },
  {
    name: 'parts',
    label: 'Spare parts',
    unit: 'money',
    min: 0,
    max: 1000,
    step: 5,
  },
  {
    name: 'hours',
    label: 'Hours of work',
    unit: 'h',
    min: 0,
    max: 20,
    step: 0.5,
  },
  {
    name: 'rate',
    label: 'Cost of an hour',
    unit: 'money',
    min: 10,
    max: 150,
    step: 5,
  },
];

export const RESALE_VALUE_OUTCOMES: readonly Outcome<
  keyof ResaleValueResult
>[] = [
  { name: 'left', label: 'What is left', unit: 'money' },
  { name: 'value', label: 'Selling price', unit: 'money' },
  { name: 'cost', label: 'Cost of the repair', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutResaleValue({
  price,
  share,
  parts,
  hours,
  rate,
}: ResaleValueNumbers): ResaleValueResult {
  const value = (price * share) / 100;
  const cost = parts + hours * rate;
  const left = value - cost;
  return { left, value, cost };
}
