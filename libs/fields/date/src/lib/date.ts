import { Day, isDay } from '@marketplace/toolkit/dates';
import { textIn } from '@marketplace/fields/shared';

/** A day such as `2026-03-09`. Of a moment, only its day counts. */
export function readDate(value: unknown): Day | undefined {
  const day = textIn(value)?.replace(/T.*$/, '') ?? '';
  return isDay(day) ? day : undefined;
}
