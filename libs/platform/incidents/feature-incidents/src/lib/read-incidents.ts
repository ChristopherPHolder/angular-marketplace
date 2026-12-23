/** One line of “Incidents”. */
export interface IncidentsRow {
  readonly id: string;
  readonly what: string;
  readonly since: string;
  readonly hit: number;
  readonly state: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readIncidentsRows(kept: unknown): readonly IncidentsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isIncidentsRow) : [];
}

function isIncidentsRow(row: unknown): row is IncidentsRow {
  const { id, what } = (row ?? {}) as Partial<IncidentsRow>;
  return typeof id === 'string' && typeof what === 'string';
}
