/** One line of “Redirects”. */
export interface RedirectsRow {
  readonly id: string;
  readonly oldAddress: string;
  readonly newAddress: string;
  readonly since: string;
  readonly visits: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRedirectsRows(kept: unknown): readonly RedirectsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRedirectsRow) : [];
}

function isRedirectsRow(row: unknown): row is RedirectsRow {
  const { id, oldAddress } = (row ?? {}) as Partial<RedirectsRow>;
  return typeof id === 'string' && typeof oldAddress === 'string';
}
