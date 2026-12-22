import { columnsOf, rowsIn } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { RowColumn } from '@marketplace/core/forms/util';

/** What a seller wrote in one line of a table, by the name of its column. */
export type Line = Readonly<Record<string, string>>;

/** A field of type `table`, ready to work with. */
export interface Lines {
  readonly columns: readonly RowColumn[];
  readonly lines: readonly Line[];
}

export const NO_LINES: Lines = { columns: [], lines: [] };

/** Leaves out lines nobody wrote anything in. */
export function linesIn(value: unknown, attribute: AttributeDefinition): Lines {
  const columns = columnsOf(attribute);
  const lines = rowsIn(value)
    .filter((cells) => cells.some(Boolean))
    .map((cells) =>
      Object.fromEntries(
        columns.map(({ name }, index) => [name, cells[index] ?? '']),
      ),
    );
  return { columns, lines };
}

/**
 * The column a widget needs for something, such as the day of an entry: the one
 * the market named, or the first of the right type that nothing else took.
 */
export function columnFor(
  columns: readonly RowColumn[],
  named: string,
  type: RowColumn['type'],
  taken: readonly (RowColumn | undefined)[] = [],
): RowColumn | undefined {
  return (
    columns.find(({ name }) => name === named) ??
    columns.find((column) => column.type === type && !taken.includes(column))
  );
}
