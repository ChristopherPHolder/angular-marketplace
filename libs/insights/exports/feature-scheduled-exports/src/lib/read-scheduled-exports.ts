/** One line of “Scheduled exports”. */
export interface ScheduledExportsRow {
  readonly id: string;
  readonly name: string;
  readonly every: string;
  readonly next: string;
  readonly goes: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readScheduledExportsRows(
  kept: unknown,
): readonly ScheduledExportsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isScheduledExportsRow) : [];
}

function isScheduledExportsRow(row: unknown): row is ScheduledExportsRow {
  const { id, name } = (row ?? {}) as Partial<ScheduledExportsRow>;
  return typeof id === 'string' && typeof name === 'string';
}
