/** One line of “Cohorts”. */
export interface CohortsRow {
  readonly id: string;
  readonly joined: string;
  readonly people: number;
  readonly afterMonth: string;
  readonly afterThreeMonths: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCohortsRows(kept: unknown): readonly CohortsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCohortsRow) : [];
}

function isCohortsRow(row: unknown): row is CohortsRow {
  const { id, joined } = (row ?? {}) as Partial<CohortsRow>;
  return typeof id === 'string' && typeof joined === 'string';
}
