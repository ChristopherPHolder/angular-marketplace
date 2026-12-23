/** One line of “Feed errors”. */
export interface FeedErrorsRow {
  readonly id: string;
  readonly listing: string;
  readonly site: string;
  readonly problem: string;
  readonly since: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readFeedErrorsRows(kept: unknown): readonly FeedErrorsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isFeedErrorsRow) : [];
}

function isFeedErrorsRow(row: unknown): row is FeedErrorsRow {
  const { id, listing } = (row ?? {}) as Partial<FeedErrorsRow>;
  return typeof id === 'string' && typeof listing === 'string';
}
