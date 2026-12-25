import type { Outcome, PlayedNumber } from '@marketplace/core/forms/ui';

export interface TradeInValueNumbers {
  readonly price: number;
  readonly years: number;
  readonly condition: number;
}

export interface TradeInValueResult {
  /** About what you get. */
  readonly value: number;
  /** Value it lost. */
  readonly lost: number;
}

/** What people can change, and how far. */
export const TRADE_IN_VALUE_FIELDS: readonly PlayedNumber<
  keyof TradeInValueNumbers
>[] = [
  {
    name: 'price',
    label: 'What it cost new',
    unit: 'money',
    min: 20,
    max: 5000,
    step: 10,
  },
  {
    name: 'years',
    label: 'Years you have had it',
    unit: 'years',
    min: 0,
    max: 15,
    step: 1,
  },
  {
    name: 'condition',
    label: 'How good it looks',
    unit: '%',
    min: 20,
    max: 100,
    step: 5,
  },
];

export const TRADE_IN_VALUE_OUTCOMES: readonly Outcome<
  keyof TradeInValueResult
>[] = [
  { name: 'value', label: 'About what you get', unit: 'money' },
  { name: 'lost', label: 'Value it lost', unit: 'money' },
];

/** Works out what the numbers come to. */
export function workOutTradeInValue({
  price,
  years,
  condition,
}: TradeInValueNumbers): TradeInValueResult {
  // A fifth of the value goes with every year, and never below a tenth.
  const value = Math.max(
    price * 0.1,
    price * 0.8 ** years * (condition / 100) * 0.8,
  );
  const lost = price - value;
  return { value, lost };
}
