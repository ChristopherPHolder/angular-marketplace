/** One line of “Access log”. */
export interface AccessLogRow {
  readonly id: string;
  readonly who: string;
  readonly whoseAccount: string;
  readonly when: string;
  readonly why: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readAccessLogRows(kept: unknown): readonly AccessLogRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isAccessLogRow) : [];
}

function isAccessLogRow(row: unknown): row is AccessLogRow {
  const { id, who } = (row ?? {}) as Partial<AccessLogRow>;
  return typeof id === 'string' && typeof who === 'string';
}
