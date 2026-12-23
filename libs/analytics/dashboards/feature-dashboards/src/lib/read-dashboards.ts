/** One line of “Dashboards”. */
export interface DashboardsRow {
  readonly id: string;
  readonly name: string;
  readonly numbers: number;
  readonly shared: string;
  readonly changed: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readDashboardsRows(kept: unknown): readonly DashboardsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isDashboardsRow) : [];
}

function isDashboardsRow(row: unknown): row is DashboardsRow {
  const { id, name } = (row ?? {}) as Partial<DashboardsRow>;
  return typeof id === 'string' && typeof name === 'string';
}
