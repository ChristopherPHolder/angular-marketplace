/** One line of “Exports”. */
export interface ExportsRow {
  readonly id: string;
  readonly file: string;
  readonly made: string;
  readonly rows: number;
  readonly size: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readExportsRows(kept: unknown): readonly ExportsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isExportsRow) : [];
}

function isExportsRow(row: unknown): row is ExportsRow {
  const { id, file } = (row ?? {}) as Partial<ExportsRow>;
  return typeof id === 'string' && typeof file === 'string';
}
