/** One line of “Where items appear”. */
export interface WhereItemsAppearRow {
  readonly id: string;
  readonly place: string;
  readonly items: number;
  readonly errors: number;
  readonly lastSent: string;
  readonly on: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readWhereItemsAppearRows(
  kept: unknown,
): readonly WhereItemsAppearRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isWhereItemsAppearRow) : [];
}

function isWhereItemsAppearRow(row: unknown): row is WhereItemsAppearRow {
  const { id, place } = (row ?? {}) as Partial<WhereItemsAppearRow>;
  return typeof id === 'string' && typeof place === 'string';
}
