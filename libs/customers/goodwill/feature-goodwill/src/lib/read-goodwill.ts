/** One line of “Goodwill”. */
export interface GoodwillRow {
  readonly id: string;
  readonly customer: string;
  readonly what: string;
  readonly value: number;
  readonly given: string;
  readonly by: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readGoodwillRows(kept: unknown): readonly GoodwillRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isGoodwillRow) : [];
}

function isGoodwillRow(row: unknown): row is GoodwillRow {
  const { id, customer } = (row ?? {}) as Partial<GoodwillRow>;
  return typeof id === 'string' && typeof customer === 'string';
}
