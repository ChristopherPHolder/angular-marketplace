import { FieldOption } from './form-schema';

/** One question that every line of a `rows` field answers. */
export interface RowColumn {
  readonly name: string;
  readonly label: string;
  readonly type: 'text' | 'number' | 'date' | 'yes-no';
  readonly required?: boolean;
  /** To choose from instead of typing. */
  readonly options?: readonly FieldOption[];
  /** Shown behind the label, such as `km`. */
  readonly unit?: string;
}

/** What stands between two cells, so it can’t stand in one. */
const BETWEEN = '|';

/**
 * A line as one text: `2024-03-01 | New brakes | 84000`. The catalog's
 * `rowsIn()` reads it again. A `|` somebody types becomes a `/`, as it would
 * start another cell. Empty when nobody filled in anything.
 */
export function rowOf(cells: readonly string[]): string {
  const words = cells.map((cell) => plainCell(cell).trim());
  return words.some(Boolean) ? words.join(` ${BETWEEN} `).trim() : '';
}

/** The cells of a line, as many as there are columns. */
export function cellsOf(
  row: string,
  columns: readonly RowColumn[],
): readonly string[] {
  const cells = row.split(BETWEEN).map((cell) => cell.trim());
  return columns.map((_, index) => cells[index] ?? '');
}

/** What can stand in a cell. */
export function plainCell(cell: string): string {
  return cell.replaceAll(BETWEEN, '/').replace(/\s/g, ' ');
}
