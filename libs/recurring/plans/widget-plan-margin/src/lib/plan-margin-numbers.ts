import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface PlanMarginNumbers {
  readonly price: number;
  readonly cost: number;
  readonly members: number;
}

export interface PlanMarginResult {
  /** Margin a month. */
  readonly margin: number;
  /** Margin in percent. */
  readonly share: number;
}

/** What people can change, and how far. */
export const PLAN_MARGIN_FIELDS: readonly PlayedNumber<
  keyof PlanMarginNumbers
>[] = [
  {
    name: 'price',
    label: 'Monthly price',
    unit: 'money',
    min: 1,
    max: 10000,
    step: 1,
  },
  {
    name: 'cost',
    label: 'Cost per subscriber',
    unit: 'money',
    min: 0,
    max: 10000,
    step: 1,
  },
  {
    name: 'members',
    label: 'Subscribers',
    unit: '',
    min: 1,
    max: 100000,
    step: 1,
  },
];

export const PLAN_MARGIN_OUTCOMES: readonly Outcome<keyof PlanMarginResult>[] =
  [
    { name: 'margin', label: 'Margin a month', unit: 'money' },
    { name: 'share', label: 'Margin in percent' },
  ];

/** Works out what the numbers come to. */
export function workOutPlanMargin({
  price,
  cost,
  members,
}: PlanMarginNumbers): PlanMarginResult {
  const margin = (price - cost) * members;
  const share = price ? Math.round(((price - cost) / price) * 100) : 0;
  return { margin, share };
}
