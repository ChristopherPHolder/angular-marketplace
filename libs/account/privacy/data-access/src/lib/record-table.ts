import { CsvValue, toCsv } from '@marketplace/core/reporting/util';

type Entry = Readonly<Record<string, unknown>>;

/**
 * A line for each record, for a spreadsheet. What is inside something else gets
 * a column of its own, such as `total.amount`, and a list is one text.
 */
export function recordTable(items: readonly Entry[]): string {
  const rows = items.map((item) => new Map(cellsOf(item)));
  const columns = [...new Set(rows.flatMap((row) => [...row.keys()]))];
  return toCsv(
    columns,
    rows.map((row) => columns.map((name) => row.get(name))),
  );
}

function cellsOf(entry: Entry, inside = ''): readonly [string, CsvValue][] {
  return Object.entries(entry).flatMap(([name, value]) =>
    isEntry(value)
      ? cellsOf(value, `${inside}${name}.`)
      : [[`${inside}${name}`, asCell(value)] as [string, CsvValue]],
  );
}

const asCell = (value: unknown): CsvValue =>
  typeof value === 'object' ? JSON.stringify(value) : (value as CsvValue);

const isEntry = (value: unknown): value is Entry =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
