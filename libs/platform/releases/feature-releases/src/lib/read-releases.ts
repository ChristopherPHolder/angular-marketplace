/** One line of “Releases”. */
export interface ReleasesRow {
  readonly id: string;
  readonly version: string;
  readonly from: string;
  readonly answerNew: string;
  readonly markets: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readReleasesRows(kept: unknown): readonly ReleasesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isReleasesRow) : [];
}

function isReleasesRow(row: unknown): row is ReleasesRow {
  const { id, version } = (row ?? {}) as Partial<ReleasesRow>;
  return typeof id === 'string' && typeof version === 'string';
}
