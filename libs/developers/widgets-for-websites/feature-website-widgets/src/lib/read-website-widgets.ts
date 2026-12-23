/** One line of “Website widgets”. */
export interface WebsiteWidgetsRow {
  readonly id: string;
  readonly name: string;
  readonly shows: string;
  readonly width: string;
  readonly live: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readWebsiteWidgetsRows(
  kept: unknown,
): readonly WebsiteWidgetsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isWebsiteWidgetsRow) : [];
}

function isWebsiteWidgetsRow(row: unknown): row is WebsiteWidgetsRow {
  const { id, name } = (row ?? {}) as Partial<WebsiteWidgetsRow>;
  return typeof id === 'string' && typeof name === 'string';
}
