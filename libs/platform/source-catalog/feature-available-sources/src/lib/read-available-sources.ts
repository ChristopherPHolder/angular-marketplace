/** One line of “Available sources”. */
export interface AvailableSourcesRow {
  readonly id: string;
  readonly source: string;
  readonly gives: string;
  readonly markets: number;
  readonly since: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readAvailableSourcesRows(
  kept: unknown,
): readonly AvailableSourcesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isAvailableSourcesRow) : [];
}

function isAvailableSourcesRow(row: unknown): row is AvailableSourcesRow {
  const { id, source } = (row ?? {}) as Partial<AvailableSourcesRow>;
  return typeof id === 'string' && typeof source === 'string';
}
