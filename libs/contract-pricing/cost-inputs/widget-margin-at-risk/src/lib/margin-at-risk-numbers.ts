import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface MarginAtRiskNumbers {
  readonly price: number;
  readonly cost: number;
}

export interface MarginAtRiskResult {
  /** Margin. */
  readonly margin: number;
  /** Margin in percent. */
  readonly share: number;
}

/** What people can change, and how far. */
export const MARGIN_AT_RISK_FIELDS: readonly PlayedNumber<
  keyof MarginAtRiskNumbers
>[] = [
  {
    name: 'price',
    label: 'Selling price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  { name: 'cost', label: 'Cost', unit: 'money', min: 0, max: 100000, step: 1 },
];

export const MARGIN_AT_RISK_OUTCOMES: readonly Outcome<
  keyof MarginAtRiskResult
>[] = [
  { name: 'margin', label: 'Margin', unit: 'money' },
  { name: 'share', label: 'Margin in percent' },
];

/** Works out what the numbers come to. */
export function workOutMarginAtRisk({
  price,
  cost,
}: MarginAtRiskNumbers): MarginAtRiskResult {
  const margin = price - cost;
  const share = price ? Math.round((margin / price) * 100) : 0;
  return { margin, share };
}
