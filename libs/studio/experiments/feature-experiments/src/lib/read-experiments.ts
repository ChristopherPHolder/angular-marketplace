/** One line of “Experiments”. */
export interface ExperimentsRow {
  readonly id: string;
  readonly experiment: string;
  readonly since: string;
  readonly people: number;
  readonly ahead: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readExperimentsRows(kept: unknown): readonly ExperimentsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isExperimentsRow) : [];
}

function isExperimentsRow(row: unknown): row is ExperimentsRow {
  const { id, experiment } = (row ?? {}) as Partial<ExperimentsRow>;
  return typeof id === 'string' && typeof experiment === 'string';
}
