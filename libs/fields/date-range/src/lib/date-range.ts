import { DayRange, daysBetween, isDay } from '@marketplace/toolkit/dates';
import { partsOf, textIn } from '@marketplace/fields/shared';

/** Both days belong to it, so one day alone is `from` and `to` at once. */
export function readDateRange(value: unknown): DayRange | undefined {
  const { from, to } = partsOf(value);
  const first = textIn(from) ?? '';
  const last = textIn(to) ?? '';
  return isDay(first) && isDay(last) && first <= last
    ? { from: first, to: last }
    : undefined;
}

export function lengthOf({ from, to }: DayRange): number {
  return daysBetween(from, to) + 1;
}
