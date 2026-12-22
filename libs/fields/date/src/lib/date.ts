import { Day, isDay } from '@marketplace/toolkit/dates';

/** A day such as `2026-03-09`. Of a moment, only its day counts. */
export function readDate(value: unknown): Day | undefined {
  const day = textIn(value)?.replace(/T.*$/, '') ?? '';
  return isDay(day) ? day : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
