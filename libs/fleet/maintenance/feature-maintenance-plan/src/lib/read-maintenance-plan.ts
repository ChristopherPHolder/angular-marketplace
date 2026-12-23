/** One line of “Maintenance plan”. */
export interface MaintenancePlanRow {
  readonly id: string;
  readonly vehicle: string;
  readonly work: string;
  readonly due: string;
  readonly kilometres: number;
  readonly booked: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readMaintenancePlanRows(
  kept: unknown,
): readonly MaintenancePlanRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isMaintenancePlanRow) : [];
}

function isMaintenancePlanRow(row: unknown): row is MaintenancePlanRow {
  const { id, vehicle } = (row ?? {}) as Partial<MaintenancePlanRow>;
  return typeof id === 'string' && typeof vehicle === 'string';
}
