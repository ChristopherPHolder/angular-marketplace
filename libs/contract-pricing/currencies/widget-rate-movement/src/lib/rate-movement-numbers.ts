import { PlayedNumber } from '@marketplace/core/forms/ui';

export interface RateMovementNumbers {
  readonly price: number;
  readonly change: number;
}

export interface RateMovementResult {
  /** New price. */
  readonly next: number;
  /** Difference. */
  readonly difference: number;
}

/** What people can change, and how far. */
export const RATE_MOVEMENT_FIELDS: readonly PlayedNumber<
  keyof RateMovementNumbers
>[] = [
  {
    name: 'price',
    label: 'Price in home currency',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  {
    name: 'change',
    label: 'Rate change in %',
    unit: '',
    min: -20,
    max: 20,
    step: 1,
  },
];

/** Works out what the numbers come to. */
export function workOutRateMovement({
  price,
  change,
}: RateMovementNumbers): RateMovementResult {
  const next = Math.round(price * (100 + change)) / 100;
  const difference = Math.round((next - price) * 100) / 100;
  return { next, difference };
}
