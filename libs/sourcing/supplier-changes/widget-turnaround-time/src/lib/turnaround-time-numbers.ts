import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface TurnaroundTimeNumbers {
  readonly waiting: number;
  readonly perDay: number;
}

export interface TurnaroundTimeResult {
  /** Working days. */
  readonly days: number;
}

/** What people can change, and how far. */
export const TURNAROUND_TIME_FIELDS: readonly PlayedNumber<
  keyof TurnaroundTimeNumbers
>[] = [
  {
    name: 'waiting',
    label: 'Changes waiting',
    unit: '',
    min: 0,
    max: 500,
    step: 1,
  },
  {
    name: 'perDay',
    label: 'Checked a day',
    unit: '',
    min: 1,
    max: 100,
    step: 1,
  },
];

export const TURNAROUND_TIME_OUTCOMES: readonly Outcome<
  keyof TurnaroundTimeResult
>[] = [{ name: 'days', label: 'Working days' }];

/** Works out what the numbers come to. */
export function workOutTurnaroundTime({
  waiting,
  perDay,
}: TurnaroundTimeNumbers): TurnaroundTimeResult {
  const days = Math.ceil(waiting / perDay);
  return { days };
}
