import { TableColumn } from './table-column';

export interface TableSort {
  readonly key: string;
  readonly direction: 'ascending' | 'descending';
}

/** What pressing a header does: up, then down, then the original order again. */
export function nextSort(
  sort: TableSort | undefined,
  key: string,
): TableSort | undefined {
  if (sort?.key !== key) return { key, direction: 'ascending' };
  return sort.direction === 'ascending'
    ? { key, direction: 'descending' }
    : undefined;
}

/** Rows without a value come last, whichever way it is sorted. */
export function sortRows<T>(
  rows: readonly T[],
  columns: readonly TableColumn<T>[],
  sort: TableSort | undefined,
  language = 'en',
): readonly T[] {
  const column = columns.find(({ key }) => key === sort?.key);
  if (!column || !sort) return rows;
  const direction = sort.direction === 'ascending' ? 1 : -1;
  const collator = new Intl.Collator(language, { numeric: true });
  return rows
    .map((row) => ({ row, value: column.value(row) }))
    .sort((a, b) => {
      const gaps = Number(isMissing(a.value)) - Number(isMissing(b.value));
      return gaps || direction * compare(a.value, b.value, collator);
    })
    .map(({ row }) => row);
}

function compare(a: unknown, b: unknown, collator: Intl.Collator): number {
  if (isMissing(a) || isMissing(b)) return 0;
  return typeof a === 'string' && typeof b === 'string'
    ? collator.compare(a, b)
    : Number(a) - Number(b);
}

function isMissing(value: unknown): boolean {
  return value === null || value === undefined || value === '';
}
