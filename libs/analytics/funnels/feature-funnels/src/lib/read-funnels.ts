/** One line of “Funnels”. */
export interface FunnelsRow {
  readonly id: string;
  readonly funnel: string;
  readonly steps: number;
  readonly getThrough: string;
  readonly changed: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readFunnelsRows(kept: unknown): readonly FunnelsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isFunnelsRow) : [];
}

function isFunnelsRow(row: unknown): row is FunnelsRow {
  const { id, funnel } = (row ?? {}) as Partial<FunnelsRow>;
  return typeof id === 'string' && typeof funnel === 'string';
}
