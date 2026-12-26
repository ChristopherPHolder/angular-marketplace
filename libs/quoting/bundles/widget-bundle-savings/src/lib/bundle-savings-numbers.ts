import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface BundleSavingsNumbers {
  readonly single: number;
  readonly bundle: number;
}

export interface BundleSavingsResult {
  /** You save. */
  readonly saved: number;
  /** Saving in percent. */
  readonly share: number;
}

/** What people can change, and how far. */
export const BUNDLE_SAVINGS_FIELDS: readonly PlayedNumber<
  keyof BundleSavingsNumbers
>[] = [
  {
    name: 'single',
    label: 'Price if bought one by one',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
  {
    name: 'bundle',
    label: 'Bundle price',
    unit: 'money',
    min: 1,
    max: 100000,
    step: 1,
  },
];

export const BUNDLE_SAVINGS_OUTCOMES: readonly Outcome<
  keyof BundleSavingsResult
>[] = [
  { name: 'saved', label: 'You save', unit: 'money' },
  { name: 'share', label: 'Saving in percent' },
];

/** Works out what the numbers come to. */
export function workOutBundleSavings({
  single,
  bundle,
}: BundleSavingsNumbers): BundleSavingsResult {
  const saved = single - bundle;
  const share = single ? Math.round((saved / single) * 100) : 0;
  return { saved, share };
}
