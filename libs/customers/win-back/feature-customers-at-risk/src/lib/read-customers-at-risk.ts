/** One line of “Customers at risk”. */
export interface CustomersAtRiskRow {
  readonly id: string;
  readonly customer: string;
  readonly lastOrder: string;
  readonly orders: number;
  readonly value: number;
  readonly contacted: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCustomersAtRiskRows(
  kept: unknown,
): readonly CustomersAtRiskRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCustomersAtRiskRow) : [];
}

function isCustomersAtRiskRow(row: unknown): row is CustomersAtRiskRow {
  const { id, customer } = (row ?? {}) as Partial<CustomersAtRiskRow>;
  return typeof id === 'string' && typeof customer === 'string';
}
