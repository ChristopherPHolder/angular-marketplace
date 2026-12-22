import { Day, addDays, weekdayOf } from '@marketplace/toolkit/dates';

const SATURDAY = 6;

/**
 * The day that many working days later. Offices are closed at the weekend.
 * Holidays differ from place to place, so they aren't counted.
 */
export function addWorkingDays(from: Day, amount: number): Day {
  let day = from;
  for (let left = amount; left > 0; ) {
    day = addDays(day, 1);
    if (weekdayOf(day) < SATURDAY) left--;
  }
  return day;
}
