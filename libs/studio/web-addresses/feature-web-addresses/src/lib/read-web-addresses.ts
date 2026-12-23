/** One line of “Web addresses”. */
export interface WebAddressesRow {
  readonly id: string;
  readonly address: string;
  readonly market: string;
  readonly certificateUntil: string;
  readonly mainOne: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readWebAddressesRows(
  kept: unknown,
): readonly WebAddressesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isWebAddressesRow) : [];
}

function isWebAddressesRow(row: unknown): row is WebAddressesRow {
  const { id, address } = (row ?? {}) as Partial<WebAddressesRow>;
  return typeof id === 'string' && typeof address === 'string';
}
