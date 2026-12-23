/** One line of “Count differences”. */
export interface CountDifferencesRow {
  readonly id: string;
  readonly place: string;
  readonly item: string;
  readonly expected: number;
  readonly counted: number;
  readonly checked: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCountDifferencesRows(
  kept: unknown,
): readonly CountDifferencesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCountDifferencesRow) : [];
}

function isCountDifferencesRow(row: unknown): row is CountDifferencesRow {
  const { id, place } = (row ?? {}) as Partial<CountDifferencesRow>;
  return typeof id === 'string' && typeof place === 'string';
}
