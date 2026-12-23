/** One line of “Page titles”. */
export interface PageTitlesRow {
  readonly id: string;
  readonly page: string;
  readonly title: string;
  readonly characters: number;
  readonly description: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readPageTitlesRows(kept: unknown): readonly PageTitlesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isPageTitlesRow) : [];
}

function isPageTitlesRow(row: unknown): row is PageTitlesRow {
  const { id, page } = (row ?? {}) as Partial<PageTitlesRow>;
  return typeof id === 'string' && typeof page === 'string';
}
