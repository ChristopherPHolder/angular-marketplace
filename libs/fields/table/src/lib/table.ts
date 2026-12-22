import { rowsIn } from '@marketplace/core/catalog/util';
import { RowColumn, rowOf } from '@marketplace/core/forms/util';
import { Texts } from '@marketplace/core/localization/util';

/** One text per line: `2024-03-01 | New brakes | 84000`. */
export function readTable(value: unknown): readonly string[] | undefined {
  const rows = rowsIn(value).map(rowOf).filter(Boolean);
  return Array.isArray(value) && rows.length ? rows : undefined;
}

/** What the lines say, without the columns in which none of them says anything. */
export function tableIn(
  rows: readonly string[],
  columns: readonly RowColumn[],
): { columns: readonly RowColumn[]; lines: readonly (readonly string[])[] } {
  const lines = rowsIn(rows);
  const filled = columns.filter((_, index) =>
    lines.some((line) => line[index]),
  );
  return {
    columns: filled,
    lines: lines.map((line) =>
      filled.map((column) => line[columns.indexOf(column)] ?? ''),
    ),
  };
}

/** The way the market writes it, by what the column is for. */
export function writeCell(
  value: string,
  { type, unit, options }: RowColumn,
  texts: Texts,
): string {
  if (options) {
    const known = options.find((option) => option.value === value);
    return texts.text(known?.label ?? value);
  }
  if (type === 'number' && value && Number.isFinite(Number(value))) {
    if (unit === '%') {
      return texts.number(Number(value) / 100, {
        style: 'percent',
        maximumFractionDigits: 1,
      });
    }
    const number = texts.number(Number(value), {
      maximumFractionDigits: 2,
    });
    return unit ? `${number}\u00a0${texts.text(unit)}` : number;
  }
  if (type === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return texts.date(value);
  }
  if (type === 'yes-no' && value) {
    return texts.text(value === 'yes' ? 'Yes' : 'No');
  }
  return value;
}
