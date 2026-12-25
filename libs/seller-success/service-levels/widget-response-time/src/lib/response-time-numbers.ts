import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface ResponseTimeNumbers {
  readonly hours: number;
  readonly messages: number;
}

export interface ResponseTimeResult {
  /** Hours spent waiting. */
  readonly total: number;
}

/** What people can change, and how far. */
export const RESPONSE_TIME_FIELDS: readonly PlayedNumber<
  keyof ResponseTimeNumbers
>[] = [
  {
    name: 'hours',
    label: 'Hours until you answer',
    unit: '',
    min: 1,
    max: 96,
    step: 1,
  },
  {
    name: 'messages',
    label: 'Messages a week',
    unit: '',
    min: 1,
    max: 500,
    step: 1,
  },
];

export const RESPONSE_TIME_OUTCOMES: readonly Outcome<
  keyof ResponseTimeResult
>[] = [{ name: 'total', label: 'Hours spent waiting' }];

/** Works out what the numbers come to. */
export function workOutResponseTime({
  hours,
  messages,
}: ResponseTimeNumbers): ResponseTimeResult {
  const total = hours * messages;
  return { total };
}
