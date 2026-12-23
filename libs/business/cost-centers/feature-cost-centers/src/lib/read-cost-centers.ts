/** One line of “Cost centers”. */
export interface CostCentersRow {
  readonly id: string;
  readonly costCenter: string;
  readonly number: number;
  readonly owner: string;
  readonly active: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCostCentersRows(kept: unknown): readonly CostCentersRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCostCentersRow) : [];
}

function isCostCentersRow(row: unknown): row is CostCentersRow {
  const { id, costCenter } = (row ?? {}) as Partial<CostCentersRow>;
  return typeof id === 'string' && typeof costCenter === 'string';
}
