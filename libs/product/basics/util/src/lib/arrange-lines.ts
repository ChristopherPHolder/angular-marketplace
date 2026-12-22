import { RowColumn } from '@marketplace/core/forms/util';
import { toNumber } from './amounts';
import { Line } from './lines';

export interface Order {
  readonly column: string;
  readonly direction: 'ascending' | 'descending';
}

/** Those with every word somewhere, whatever the order. */
export function findLines(
  lines: readonly Line[],
  asked: string,
): readonly Line[] {
  const words = asked.toLowerCase().split(/\s+/).filter(Boolean);
  return lines.filter((line) => {
    const text = Object.values(line).join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/** What is empty stays at the end, whichever way round. */
export function orderLines(
  lines: readonly Line[],
  order: Order | undefined,
  columns: readonly RowColumn[],
  language: string,
): readonly Line[] {
  const column = columns.find(({ name }) => name === order?.column);
  if (!order || !column) return lines;
  const way = order.direction === 'ascending' ? 1 : -1;
  const words = new Intl.Collator(language, { numeric: true });
  const compare = (a: string, b: string) =>
    column.type === 'number'
      ? (toNumber(a) ?? 0) - (toNumber(b) ?? 0)
      : words.compare(a, b);
  return [...lines].sort((one, other) => {
    const [a, b] = [one[column.name], other[column.name]];
    if (!a || !b) return Number(!a) - Number(!b);
    return way * compare(a, b);
  });
}

/** Of a column with numbers. What isn't one counts for nothing. */
export const sumOf = (lines: readonly Line[], { name }: RowColumn): number =>
  Number(
    lines
      .reduce((sum, line) => sum + (toNumber(line[name]) ?? 0), 0)
      .toPrecision(12),
  );
