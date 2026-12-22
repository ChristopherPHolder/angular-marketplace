import { RowColumn } from '@marketplace/core/forms/util';
import {
  Line,
  Lines,
  columnFor,
  toNumber,
} from '@marketplace/product/basics/util';
import { DatedLogOptions } from './dated-log-options';

export interface LogColumns {
  readonly when?: RowColumn;
  readonly what?: RowColumn;
  readonly number?: RowColumn;
  /** Everything else there is about it. */
  readonly others: readonly RowColumn[];
}

export interface LogEntry {
  readonly line: Line;
  /** How long nothing was written before this, when that is longer than usual. */
  readonly gap?: number;
  /** Its number is lower than one before, which can't be. */
  readonly isOdd: boolean;
}

export function logColumns(
  { columns }: Lines,
  options: Pick<DatedLogOptions, 'when' | 'what'>,
): LogColumns {
  const when = columnFor(columns, options.when, 'date') ?? columns[0];
  const what = columnFor(columns, options.what, 'text', [when]);
  const number = columnFor(columns, '', 'number', [when, what]);
  return {
    when,
    what,
    number,
    others: columns.filter((one) => ![when, what, number].includes(one)),
  };
}

/** The oldest first. Lines without a real day stay where they were written. */
export function logEntries(
  { lines }: Lines,
  { when, number }: LogColumns,
  { gapMonths, grows }: Pick<DatedLogOptions, 'gapMonths' | 'grows'>,
): readonly LogEntry[] {
  const dayOf = (line: Line) => monthsAt(when && line[when.name]);
  const sorted = lines.every((line) => dayOf(line) !== undefined)
    ? [...lines].sort((a, b) => (dayOf(a) ?? 0) - (dayOf(b) ?? 0))
    : lines;
  let highest = -Infinity;
  return sorted.map((line, index) => {
    const day = dayOf(line);
    const before = index ? dayOf(sorted[index - 1]) : undefined;
    const gap =
      gapMonths && day !== undefined && before !== undefined
        ? Math.floor(day - before)
        : 0;
    const value = number && toNumber(line[number.name]);
    const isOdd = grows && value !== undefined && value < highest;
    highest = Math.max(highest, value ?? highest);
    return {
      line,
      isOdd,
      ...(gapMonths && gap >= gapMonths ? { gap } : {}),
    };
  });
}

/** Counted in months since the year 0, for `2024`, `2024-03` and `2024-03-09`. */
function monthsAt(day: string | undefined): number | undefined {
  const [, year, month = '01', date = '01'] =
    /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(day ?? '') ?? [];
  return year === undefined
    ? undefined
    : Number(year) * 12 + Number(month) - 1 + (Number(date) - 1) / 31;
}
