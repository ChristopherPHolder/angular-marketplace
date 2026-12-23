/** One line of “Time windows”. */
export interface TimeWindowsRow {
  readonly id: string;
  readonly day: string;
  readonly from: string;
  readonly until: string;
  readonly deliveries: number;
  readonly open: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readTimeWindowsRows(kept: unknown): readonly TimeWindowsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isTimeWindowsRow) : [];
}

function isTimeWindowsRow(row: unknown): row is TimeWindowsRow {
  const { id, day } = (row ?? {}) as Partial<TimeWindowsRow>;
  return typeof id === 'string' && typeof day === 'string';
}
