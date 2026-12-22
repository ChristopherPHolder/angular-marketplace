import { DayRange, daysBetween, isDay } from '@marketplace/toolkit/dates';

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

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
