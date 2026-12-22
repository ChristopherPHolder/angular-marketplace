/** One line of “Traffic sources”. */
export interface TrafficSourcesRow {
  readonly id: string;
  readonly source: string;
  readonly visits: number;
  readonly share: string;
  readonly bought: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readTrafficSourcesRows(
  kept: unknown,
): readonly TrafficSourcesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isTrafficSourcesRow) : [];
}

function isTrafficSourcesRow(row: unknown): row is TrafficSourcesRow {
  const { id, source } = (row ?? {}) as Partial<TrafficSourcesRow>;
  return typeof id === 'string' && typeof source === 'string';
}
