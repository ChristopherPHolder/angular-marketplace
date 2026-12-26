import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface ImportDutiesNumbers {
  readonly value: number;
  readonly delivery: number;
  readonly duty: number;
  readonly rate: number;
}

export interface ImportDutiesResult {
  /** All together. */
  readonly total: number;
  /** Duties. */
  readonly duties: number;
  /** Tax at the border. */
  readonly tax: number;
}

/** What people can change, and how far. */
export const IMPORT_DUTIES_FIELDS: readonly PlayedNumber<
  keyof ImportDutiesNumbers
>[] = [
  {
    name: 'value',
    label: 'What it costs',
    unit: 'money',
    min: 10,
    max: 5000,
    step: 10,
  },
  {
    name: 'delivery',
    label: 'Delivery',
    unit: 'money',
    min: 0,
    max: 500,
    step: 5,
  },
  { name: 'duty', label: 'Duty', unit: '%', min: 0, max: 20, step: 1 },
  {
    name: 'rate',
    label: 'Tax where you live',
    unit: '%',
    min: 0,
    max: 27,
    step: 1,
  },
];

export const IMPORT_DUTIES_OUTCOMES: readonly Outcome<
  keyof ImportDutiesResult
>[] = [
  { name: 'total', label: 'All together', unit: 'money' },
  { name: 'duties', label: 'Duties', unit: 'money' },
  { name: 'tax', label: 'Tax at the border', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutImportDuties({
  value,
  delivery,
  duty,
  rate,
}: ImportDutiesNumbers): ImportDutiesResult {
  // Below 150, the border asks for tax only.
  const duties = value > 150 ? ((value + delivery) * duty) / 100 : 0;
  const tax = ((value + delivery + duties) * rate) / 100;
  const total = value + delivery + duties + tax;
  return { total, duties, tax };
}
