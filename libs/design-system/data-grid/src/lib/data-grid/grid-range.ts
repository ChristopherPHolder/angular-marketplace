/** A cell. The row above the first one is the header, -1. */
export interface GridPlace {
  readonly row: number;
  readonly column: number;
}

/** Several cells next to each other. Both ends are in it. */
export interface GridRange {
  readonly rows: readonly [number, number];
  readonly columns: readonly [number, number];
}

/** From one corner to the other, whichever comes first. */
export function rangeBetween(one: GridPlace, other: GridPlace): GridRange {
  const inOrder = (a: number, b: number) =>
    [Math.min(a, b), Math.max(a, b)] as const;
  return {
    rows: inOrder(Math.max(0, one.row), Math.max(0, other.row)),
    columns: inOrder(one.column, other.column),
  };
}

export function isInRange(
  { rows, columns }: GridRange,
  { row, column }: GridPlace,
): boolean {
  return (
    row >= rows[0] &&
    row <= rows[1] &&
    column >= columns[0] &&
    column <= columns[1]
  );
}

/** Where a key leads. Nothing for keys that don’t move. */
export function placeAfterKey(
  { row, column }: GridPlace,
  { key, ctrlKey, metaKey }: Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey'>,
  size: { readonly rows: number; readonly columns: number },
  page: number,
): GridPlace | undefined {
  const far = ctrlKey || metaKey;
  const last = { row: size.rows - 1, column: size.columns - 1 };
  const next = {
    ArrowUp: { row: far ? 0 : row - 1, column },
    ArrowDown: { row: far ? last.row : row + 1, column },
    ArrowLeft: { row, column: far ? 0 : column - 1 },
    ArrowRight: { row, column: far ? last.column : column + 1 },
    Home: { row: far ? 0 : row, column: 0 },
    End: { row: far ? last.row : row, column: last.column },
    PageUp: { row: Math.max(row - page, 0), column },
    PageDown: { row: row + page, column },
  }[key];
  return (
    next && {
      row: Math.max(-1, Math.min(last.row, next.row)),
      column: Math.max(0, Math.min(last.column, next.column)),
    }
  );
}
