/** One line of “Payment methods”. */
export interface PaymentMethodsRow {
  readonly id: string;
  readonly name: string;
  readonly ends: string;
  readonly expires: string;
  readonly usedFirst: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readPaymentMethodsRows(
  kept: unknown,
): readonly PaymentMethodsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isPaymentMethodsRow) : [];
}

function isPaymentMethodsRow(row: unknown): row is PaymentMethodsRow {
  const { id, name } = (row ?? {}) as Partial<PaymentMethodsRow>;
  return typeof id === 'string' && typeof name === 'string';
}
