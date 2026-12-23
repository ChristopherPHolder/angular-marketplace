/** One line of “Price tags”. */
export interface PriceTagsRow {
  readonly id: string;
  readonly item: string;
  readonly price: number;
  readonly unit: string;
  readonly changed: string;
  readonly printed: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readPriceTagsRows(kept: unknown): readonly PriceTagsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isPriceTagsRow) : [];
}

function isPriceTagsRow(row: unknown): row is PriceTagsRow {
  const { id, item } = (row ?? {}) as Partial<PriceTagsRow>;
  return typeof id === 'string' && typeof item === 'string';
}
