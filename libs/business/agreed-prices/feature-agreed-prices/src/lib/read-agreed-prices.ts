/** One line of “Agreed prices”. */
export interface AgreedPricesRow {
  readonly id: string;
  readonly article: string;
  readonly price: number;
  readonly normalPrice: number;
  readonly validUntil: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readAgreedPricesRows(
  kept: unknown,
): readonly AgreedPricesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isAgreedPricesRow) : [];
}

function isAgreedPricesRow(row: unknown): row is AgreedPricesRow {
  const { id, article } = (row ?? {}) as Partial<AgreedPricesRow>;
  return typeof id === 'string' && typeof article === 'string';
}
