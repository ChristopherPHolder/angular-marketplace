/** One line of “Service status”. */
export interface ServiceStatusRow {
  readonly id: string;
  readonly service: string;
  readonly state: string;
  readonly answers: string;
  readonly since: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readServiceStatusRows(
  kept: unknown,
): readonly ServiceStatusRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isServiceStatusRow) : [];
}

function isServiceStatusRow(row: unknown): row is ServiceStatusRow {
  const { id, service } = (row ?? {}) as Partial<ServiceStatusRow>;
  return typeof id === 'string' && typeof service === 'string';
}
