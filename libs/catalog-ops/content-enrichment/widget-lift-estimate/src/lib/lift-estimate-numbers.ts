import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface LiftEstimateNumbers {
  readonly views: number;
  readonly rate: number;
  readonly lift: number;
}

export interface LiftEstimateResult {
  /** Extra sales a month. */
  readonly extra: number;
}

/** What people can change, and how far. */
export const LIFT_ESTIMATE_FIELDS: readonly PlayedNumber<
  keyof LiftEstimateNumbers
>[] = [
  {
    name: 'views',
    label: 'Views a month',
    unit: '',
    min: 100,
    max: 1000000,
    step: 1,
  },
  {
    name: 'rate',
    label: 'Sales per hundred views',
    unit: '',
    min: 0,
    max: 20,
    step: 1,
  },
  {
    name: 'lift',
    label: 'Expected lift in %',
    unit: '',
    min: 0,
    max: 100,
    step: 1,
  },
];

export const LIFT_ESTIMATE_OUTCOMES: readonly Outcome<
  keyof LiftEstimateResult
>[] = [{ name: 'extra', label: 'Extra sales a month' }];

/** Works out what the numbers come to. */
export function workOutLiftEstimate({
  views,
  rate,
  lift,
}: LiftEstimateNumbers): LiftEstimateResult {
  const extra = Math.round(((views * rate) / 100) * (lift / 100));
  return { extra };
}
