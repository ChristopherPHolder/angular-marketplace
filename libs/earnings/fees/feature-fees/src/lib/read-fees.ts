/** One line of “Fees”. */
export interface FeesRow {
  readonly id: string;
  readonly what: string;
  readonly when: string;
  readonly share: string;
  readonly least: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readFeesRows(kept: unknown): readonly FeesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isFeesRow) : [];
}

function isFeesRow(row: unknown): row is FeesRow {
  const { id, what } = (row ?? {}) as Partial<FeesRow>;
  return typeof id === 'string' && typeof what === 'string';
}
