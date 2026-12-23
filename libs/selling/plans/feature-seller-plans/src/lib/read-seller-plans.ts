/** One line of “Seller plans”. */
export interface SellerPlansRow {
  readonly id: string;
  readonly plan: string;
  readonly listings: number;
  readonly feePerSale: string;
  readonly perMonth: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readSellerPlansRows(kept: unknown): readonly SellerPlansRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isSellerPlansRow) : [];
}

function isSellerPlansRow(row: unknown): row is SellerPlansRow {
  const { id, plan } = (row ?? {}) as Partial<SellerPlansRow>;
  return typeof id === 'string' && typeof plan === 'string';
}
