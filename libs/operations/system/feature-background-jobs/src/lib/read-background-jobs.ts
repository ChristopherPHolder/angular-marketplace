/** One line of “Background jobs”. */
export interface BackgroundJobsRow {
  readonly id: string;
  readonly job: string;
  readonly lastRun: string;
  readonly took: string;
  readonly wentWell: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readBackgroundJobsRows(
  kept: unknown,
): readonly BackgroundJobsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isBackgroundJobsRow) : [];
}

function isBackgroundJobsRow(row: unknown): row is BackgroundJobsRow {
  const { id, job } = (row ?? {}) as Partial<BackgroundJobsRow>;
  return typeof id === 'string' && typeof job === 'string';
}
