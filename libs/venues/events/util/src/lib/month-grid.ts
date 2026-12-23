import { addDays, addMonths, weekdayOf } from '@marketplace/toolkit/dates';

export interface MonthDay<Entry> {
  /** `2026-03-09` */
  readonly day: string;
  /** Before the first or after the last of the month, to fill the week. */
  readonly isOutside: boolean;
  readonly entries: readonly Entry[];
}

/**
 * Whole weeks from Monday on, with what happens on each day.
 *
 * @param month `2026-03`
 */
export function monthGrid<Entry extends { readonly startsAt: string }>(
  month: string,
  entries: readonly Entry[],
): readonly (readonly MonthDay<Entry>[])[] {
  const first = `${month}-01`;
  const last = addDays(addMonths(first, 1), -1);
  const start = addDays(first, 1 - weekdayOf(first));
  const weeks: MonthDay<Entry>[][] = [];
  for (let day = start; day <= last; day = addDays(day, 7)) {
    weeks.push(
      Array.from({ length: 7 }, (_, index) => {
        const one = addDays(day, index);
        return {
          day: one,
          isOutside: one.slice(0, 7) !== month,
          entries: entries.filter(({ startsAt }) => startsAt.startsWith(one)),
        };
      }),
    );
  }
  return weeks;
}
